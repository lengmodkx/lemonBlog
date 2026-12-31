'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PlanetSceneProps {
  onReady?: () => void;
  /** Called during user drag so DOM orbital stations can glide in sync with the planet. */
  onOrbitNudge?: (deltaRadians: number) => void;
  /** Called once when the visitor first drags the planet (e.g., to hide the drag hint). */
  onFirstDrag?: () => void;
}

/**
 * The Night Atlas hero centerpiece: a living, interactive ringed world with
 * twinkling shader starfield, drifting constellation lines, Keplerian ring dust,
 * dual orbiting moons, occasional shooting stars, and damped drag-to-spin inertia.
 */
export default function PlanetScene({ onReady, onOrbitNudge, onFirstDrag }: PlanetSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);
  const onOrbitNudgeRef = useRef(onOrbitNudge);
  const onFirstDragRef = useRef(onFirstDrag);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    onOrbitNudgeRef.current = onOrbitNudge;
  }, [onOrbitNudge]);

  useEffect(() => {
    onFirstDragRef.current = onFirstDrag;
  }, [onFirstDrag]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const stage = canvas.parentElement;
    if (!stage) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.25, 10.9);
    camera.lookAt(0, 0, 0);

    const random = (() => {
      let seed = 20261007;
      return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    })();

    const disposables: Array<{ dispose: () => void }> = [];

    /* 1. Twinkling Multi-Tone Starfield (Custom ShaderMaterial) */
    const starCount = 1500;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starPhases = new Float32Array(starCount);
    const starSpeeds = new Float32Array(starCount);
    const colorWarm = new THREE.Color('#f4e8d4');
    const colorGold = new THREE.Color('#deb98a');
    const colorCool = new THREE.Color('#d2dcf0');

    for (let i = 0; i < starCount; i += 1) {
      starPositions[i * 3] = (random() - 0.5) * 38;
      starPositions[i * 3 + 1] = (random() - 0.5) * 26;
      starPositions[i * 3 + 2] = -28 + random() * 24;
      const pick = random();
      const color = pick < 0.62 ? colorWarm : pick < 0.88 ? colorGold : colorCool;
      const brightness = 0.42 + random() * 0.58;
      starColors[i * 3] = color.r * brightness;
      starColors[i * 3 + 1] = color.g * brightness;
      starColors[i * 3 + 2] = color.b * brightness;
      starSizes[i] = 1.4 + Math.pow(random(), 2.2) * 4.2;
      starPhases[i] = random() * Math.PI * 2;
      starSpeeds[i] = 0.8 + random() * 2.6;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    starGeometry.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    starGeometry.setAttribute('aPhase', new THREE.BufferAttribute(starPhases, 1));
    starGeometry.setAttribute('aSpeed', new THREE.BufferAttribute(starSpeeds, 1));

    const starUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    };

    const starMaterial = new THREE.ShaderMaterial({
      uniforms: starUniforms,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        attribute float aSpeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vColor = color;
          float wave = 0.5 + 0.5 * sin(uTime * aSpeed + aPhase);
          vTwinkle = 0.42 + 0.58 * pow(wave, 1.4);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (10.5 / max(-mvPosition.z, 1.0)) * (0.85 + 0.28 * vTwinkle);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vec2 d = gl_PointCoord - vec2(0.5);
          float dist = length(d);
          if (dist > 0.5) discard;
          float core = smoothstep(0.5, 0.05, dist);
          float glow = pow(core, 1.8);
          gl_FragColor = vec4(vColor * (1.1 + 0.35 * vTwinkle), glow * vTwinkle * 0.95);
        }
      `,
    });

    const starFieldGroup = new THREE.Group();
    const stars = new THREE.Points(starGeometry, starMaterial);
    starFieldGroup.add(stars);
    disposables.push(starGeometry, starMaterial);

    /* 2. Subtle Background Constellation Lines (Living Star Atlas) */
    const constellationNodes: THREE.Vector3[] = [];
    for (let i = 0; i < 22; i += 1) {
      const angle = (i / 22) * Math.PI * 2 + random() * 0.45;
      const rad = 3.2 + random() * 4.4;
      const x = Math.cos(angle) * rad * 1.25;
      const y = Math.sin(angle) * rad * 0.85;
      const z = -6.5 - random() * 6.5;
      constellationNodes.push(new THREE.Vector3(x, y, z));
    }

    const linePositions: number[] = [];
    for (let i = 0; i < constellationNodes.length; i += 1) {
      for (let j = i + 1; j < constellationNodes.length; j += 1) {
        const dist = constellationNodes[i].distanceTo(constellationNodes[j]);
        if (dist > 1.8 && dist < 3.6) {
          linePositions.push(
            constellationNodes[i].x,
            constellationNodes[i].y,
            constellationNodes[i].z,
            constellationNodes[j].x,
            constellationNodes[j].y,
            constellationNodes[j].z,
          );
        }
      }
    }

    const constellationGeo = new THREE.BufferGeometry();
    constellationGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const constellationMat = new THREE.LineBasicMaterial({
      color: 0xd8bf9d,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const constellationLines = new THREE.LineSegments(constellationGeo, constellationMat);
    starFieldGroup.add(constellationLines);
    disposables.push(constellationGeo, constellationMat);

    // Constellation anchor stars
    const anchorPos = new Float32Array(constellationNodes.length * 3);
    constellationNodes.forEach((v, idx) => {
      anchorPos[idx * 3] = v.x;
      anchorPos[idx * 3 + 1] = v.y;
      anchorPos[idx * 3 + 2] = v.z;
    });
    const anchorGeo = new THREE.BufferGeometry();
    anchorGeo.setAttribute('position', new THREE.BufferAttribute(anchorPos, 3));
    const anchorMat = new THREE.PointsMaterial({
      color: 0xffe9c7,
      size: 0.11,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    starFieldGroup.add(new THREE.Points(anchorGeo, anchorMat));
    disposables.push(anchorGeo, anchorMat);

    scene.add(starFieldGroup);

    /* 3. Occasional Shooting Stars (Meteors) */
    interface Meteor {
      line: THREE.Line;
      material: THREE.LineBasicMaterial;
      geometry: THREE.BufferGeometry;
      origin: THREE.Vector3;
      dir: THREE.Vector3;
      speed: number;
      length: number;
      age: number;
      duration: number;
      cooldown: number;
      active: boolean;
    }

    const meteors: Meteor[] = [];
    const meteorCount = 3;
    for (let i = 0; i < meteorCount; i += 1) {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(6);
      const cols = new Float32Array([
        1.0, 0.96, 0.88, // bright head
        0.85, 0.72, 0.55, // warm gold tail
      ]);
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      disposables.push(geo, mat);

      meteors.push({
        line,
        material: mat,
        geometry: geo,
        origin: new THREE.Vector3(),
        dir: new THREE.Vector3(-1, -0.5, 0).normalize(),
        speed: 14,
        length: 1.8,
        age: 0,
        duration: 1.0,
        cooldown: 1.4 + i * 2.4 + random() * 1.5,
        active: false,
      });
    }

    const spawnMeteor = (m: Meteor) => {
      const startX = -1.5 + random() * 8.5;
      const startY = 2.0 + random() * 4.0;
      const startZ = -4.5 - random() * 5.0;
      m.origin.set(startX, startY, startZ);
      const angle = Math.PI + 0.35 + random() * 0.42;
      m.dir.set(Math.cos(angle), Math.sin(angle), (random() - 0.5) * 0.15).normalize();
      m.speed = 11 + random() * 7;
      m.length = 1.4 + random() * 1.4;
      m.duration = 0.65 + random() * 0.45;
      m.age = 0;
      m.active = true;
    };

    /* 4. Planet Texture with Subtle Swirling Storm Features so Spin Reads Clearly */
    const planetCanvas = document.createElement('canvas');
    planetCanvas.width = 1024;
    planetCanvas.height = 512;
    const tex = planetCanvas.getContext('2d');
    if (!tex) {
      renderer.dispose();
      return;
    }
    const base = tex.createLinearGradient(0, 0, 0, 512);
    base.addColorStop(0, '#dfc79f');
    base.addColorStop(0.24, '#c4a47b');
    base.addColorStop(0.5, '#a48058');
    base.addColorStop(0.75, '#7c5a3e');
    base.addColorStop(1, '#493221');
    tex.fillStyle = base;
    tex.fillRect(0, 0, 1024, 512);

    const bandPalette = [
      'rgba(248,232,208,',
      'rgba(212,180,136,',
      'rgba(176,143,101,',
      'rgba(139,107,75,',
      'rgba(235,216,188,',
      'rgba(92,64,44,',
    ];
    for (let i = 0; i < 72; i += 1) {
      const y = random() * 512;
      const h = 2 + random() * 26;
      const alpha = 0.12 + random() * 0.28;
      const color = bandPalette[Math.floor(random() * bandPalette.length)];
      tex.fillStyle = `${color}${alpha.toFixed(3)})`;
      tex.beginPath();
      for (let x = 0; x <= 1024; x += 16) {
        const wave = Math.sin(x * 0.012 + i * 0.7) * 5 + Math.sin(x * 0.031 + i) * 2;
        if (x === 0) tex.moveTo(x, y + wave);
        else tex.lineTo(x, y + wave);
      }
      for (let x = 1024; x >= 0; x -= 16) {
        const wave = Math.sin(x * 0.012 + i * 0.7) * 5 + Math.cos(x * 0.03 + i) * 2.2;
        tex.lineTo(x, y + h + wave);
      }
      tex.closePath();
      tex.fill();
    }

    // Add distinct atmospheric oval eddies so planetary rotation is unmistakably legible
    const storms = [
      { x: 260, y: 295, rx: 52, ry: 22, c1: 'rgba(255,240,214,0.42)', c2: 'rgba(130,86,52,0.0)' },
      { x: 640, y: 196, rx: 38, ry: 16, c1: 'rgba(244,218,178,0.34)', c2: 'rgba(120,82,48,0.0)' },
      { x: 840, y: 332, rx: 44, ry: 18, c1: 'rgba(116,74,45,0.34)', c2: 'rgba(116,74,45,0.0)' },
      { x: 470, y: 245, rx: 28, ry: 12, c1: 'rgba(255,244,225,0.36)', c2: 'rgba(255,244,225,0.0)' },
    ];
    for (const s of storms) {
      tex.save();
      tex.translate(s.x, s.y);
      tex.scale(1, s.ry / s.rx);
      const grad = tex.createRadialGradient(0, 0, 2, 0, 0, s.rx);
      grad.addColorStop(0, s.c1);
      grad.addColorStop(1, s.c2);
      tex.fillStyle = grad;
      tex.beginPath();
      tex.arc(0, 0, s.rx, 0, Math.PI * 2);
      tex.fill();
      tex.restore();
    }

    for (let i = 0; i < 560; i += 1) {
      tex.globalAlpha = 0.04 + random() * 0.08;
      tex.fillStyle = random() > 0.5 ? '#fff3df' : '#4a3423';
      tex.fillRect(random() * 1024, random() * 512, 20 + random() * 160, 0.6 + random() * 2.4);
    }
    tex.globalAlpha = 1;
    const planetTexture = new THREE.CanvasTexture(planetCanvas);
    planetTexture.colorSpace = THREE.SRGBColorSpace;
    planetTexture.wrapS = THREE.RepeatWrapping;
    planetTexture.anisotropy = 8;
    disposables.push(planetTexture);

    /* 5. Ring Texture */
    const ringCanvas = document.createElement('canvas');
    ringCanvas.width = 1024;
    ringCanvas.height = 1024;
    const rtex = ringCanvas.getContext('2d');
    if (!rtex) {
      renderer.dispose();
      return;
    }
    const cx = 512;
    for (let radius = 286; radius <= 506; radius += 1.05) {
      const t = (radius - 286) / 220;
      let alpha = 0.035 + 0.18 * Math.pow(Math.sin(Math.PI * t), 0.78) * (0.5 + 0.5 * random());
      if (t > 0.36 && t < 0.455) alpha *= 0.12;
      if (t > 0.15 && t < 0.22) alpha *= 1.85;
      if (t > 0.79) alpha *= Math.max(0.05, (1 - t) * 4.5);
      rtex.strokeStyle = `rgba(235,214,181,${alpha.toFixed(3)})`;
      rtex.lineWidth = 1.4;
      rtex.beginPath();
      rtex.arc(cx, cx, radius, 0, Math.PI * 2);
      rtex.stroke();
    }
    const ringTexture = new THREE.CanvasTexture(ringCanvas);
    ringTexture.colorSpace = THREE.SRGBColorSpace;
    disposables.push(ringTexture);

    /* 6. World Hierarchy */
    const world = new THREE.Group();
    const baseTiltX = 0.62;
    const baseTiltZ = -0.3;
    world.rotation.x = baseTiltX;
    world.rotation.z = baseTiltZ;
    scene.add(world);

    const planetGeometry = new THREE.SphereGeometry(1.32, 96, 96);
    const planetMaterial = new THREE.MeshStandardMaterial({
      map: planetTexture,
      roughness: 0.76,
      metalness: 0.04,
    });
    const planet = new THREE.Mesh(planetGeometry, planetMaterial);
    world.add(planet);
    disposables.push(planetGeometry, planetMaterial);

    // Soft Warm Fresnel Atmospheric Rim around the Planet (FrontSide — zero dark outline!)
    const atmoGeometry = new THREE.SphereGeometry(1.345, 64, 64);
    const atmoMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.6);
          gl_FragColor = vec4(0.95, 0.82, 0.60, fresnel * 0.45);
        }
      `,
    });
    const atmosphere = new THREE.Mesh(atmoGeometry, atmoMaterial);
    world.add(atmosphere);
    disposables.push(atmoGeometry, atmoMaterial);

    const ringGeometry = new THREE.PlaneGeometry(6.2, 6.2);
    const ringMaterial = new THREE.MeshBasicMaterial({
      map: ringTexture,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      opacity: 0.96,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = -Math.PI / 2;
    world.add(ring);
    disposables.push(ringGeometry, ringMaterial);

    /* 7. Keplerian Shimmering Ring Dust Particles */
    const dustCount = 460;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustRadii = new Float32Array(dustCount);
    const dustAngles = new Float32Array(dustCount);
    const dustSpeeds = new Float32Array(dustCount);
    const dustHeights = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i += 1) {
      const r = 1.76 + random() * 1.28;
      const ang = random() * Math.PI * 2;
      const y = (random() - 0.5) * 0.045;
      dustRadii[i] = r;
      dustAngles[i] = ang;
      dustSpeeds[i] = (0.34 / Math.pow(r, 1.35)) * (0.85 + random() * 0.3);
      dustHeights[i] = y;
      dustPositions[i * 3] = Math.cos(ang) * r;
      dustPositions[i * 3 + 1] = y;
      dustPositions[i * 3 + 2] = Math.sin(ang) * r;
    }

    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: 0xf7e3c3,
      size: 0.042,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ringDust = new THREE.Points(dustGeometry, dustMaterial);
    world.add(ringDust);
    disposables.push(dustGeometry, dustMaterial);

    /* 8. Luminous Thin Orbital Tracks + Dual Moons */
    const buildOrbitTrack = (radius: number, opacity: number) => {
      const pts: THREE.Vector3[] = [];
      const segs = 128;
      for (let i = 0; i < segs; i += 1) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: 0xd8bf9d,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      disposables.push(geo, mat);
      return new THREE.LineLoop(geo, mat);
    };

    const innerOrbitTrack = buildOrbitTrack(3.32, 0.22);
    world.add(innerOrbitTrack);

    const outerOrbitPlane = new THREE.Group();
    outerOrbitPlane.rotation.x = 0.22;
    outerOrbitPlane.rotation.z = 0.16;
    outerOrbitPlane.add(buildOrbitTrack(3.86, 0.13));
    world.add(outerOrbitPlane);

    // Primary Moon + warm halo
    const moonPivot = new THREE.Group();
    moonPivot.rotation.y = 0.8;
    world.add(moonPivot);
    const moonGeometry = new THREE.SphereGeometry(0.075, 24, 24);
    const moonMaterial = new THREE.MeshBasicMaterial({ color: 0xf4e4c9 });
    const moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.position.set(3.32, 0, 0);
    moonPivot.add(moon);
    disposables.push(moonGeometry, moonMaterial);

    // Secondary Outer Moon
    const outerMoonPivot = new THREE.Group();
    outerMoonPivot.rotation.y = 3.9;
    outerOrbitPlane.add(outerMoonPivot);
    const outerMoonGeo = new THREE.SphereGeometry(0.048, 20, 20);
    const outerMoonMat = new THREE.MeshBasicMaterial({ color: 0xd8bf9d });
    const outerMoon = new THREE.Mesh(outerMoonGeo, outerMoonMat);
    outerMoon.position.set(3.86, 0, 0);
    outerMoonPivot.add(outerMoon);
    disposables.push(outerMoonGeo, outerMoonMat);

    /* 9. Lighting */
    const ambient = new THREE.AmbientLight(0x8e7b64, 1.08);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xfff1d8, 2.35);
    keyLight.position.set(5, 4.5, 6.5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0xffb58c, 11.5, 28, 2);
    fillLight.position.set(-4.5, -3.2, 4.5);
    scene.add(fillLight);

    /* 10. Interactive Pointer Parallax + Drag-to-Spin with Damped Inertia */
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0.25 };
    const drag = {
      active: false,
      pointerId: -1,
      lastX: 0,
      lastY: 0,
      velY: 0,
      velX: 0,
      tiltOffsetX: 0,
      tiltOffsetZ: 0,
      notified: false,
    };

    const handleWindowPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    const handleCanvasPointerDown = (event: PointerEvent) => {
      if (reduceMotion) return;
      drag.active = true;
      drag.pointerId = event.pointerId;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
      canvas.classList.add('dragging');
    };

    const handleCanvasPointerMove = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.lastX;
      const dy = event.clientY - drag.lastY;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;

      const deltaSpin = dx * 0.0085;
      drag.velY = deltaSpin;
      drag.velX = dy * 0.0045;

      planet.rotation.y += deltaSpin;
      ring.rotation.z -= deltaSpin * 0.35;
      drag.tiltOffsetX = Math.max(-0.42, Math.min(0.42, drag.tiltOffsetX + dy * 0.0032));
      drag.tiltOffsetZ = Math.max(-0.32, Math.min(0.32, drag.tiltOffsetZ - dx * 0.0014));
      onOrbitNudgeRef.current?.(deltaSpin * 0.65);

      if (!drag.notified && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
        drag.notified = true;
        onFirstDragRef.current?.();
      }
    };

    const handleCanvasPointerUp = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      drag.active = false;
      drag.pointerId = -1;
      canvas.releasePointerCapture?.(event.pointerId);
      canvas.classList.remove('dragging');
    };

    if (!reduceMotion) {
      if (window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
        document.documentElement.addEventListener('mouseleave', handlePointerLeave);
      }
      canvas.addEventListener('pointerdown', handleCanvasPointerDown);
      canvas.addEventListener('pointermove', handleCanvasPointerMove);
      canvas.addEventListener('pointerup', handleCanvasPointerUp);
      canvas.addEventListener('pointercancel', handleCanvasPointerUp);
    }

    let frameId = 0;
    let disposed = false;
    let inView = true;
    let lastNow = performance.now();
    let elapsedTotal = 0;
    const render = () => renderer.render(scene, camera);

    const resize = () => {
      if (disposed) return;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      starUniforms.uPixelRatio.value = dpr;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    disposables.push({ dispose: () => ro.disconnect() });

    canvas.classList.add('ready');
    onReadyRef.current?.();

    const loop = (now: number) => {
      frameId = 0;
      if (disposed || reduceMotion || !inView) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      elapsedTotal += dt;

      starUniforms.uTime.value = elapsedTotal;

      // Smooth damped drag inertia + steady planetary rotation
      if (!drag.active) {
        planet.rotation.y += 0.32 * dt + drag.velY;
        ring.rotation.z -= 0.08 * dt + drag.velY * 0.35;
        drag.velY *= 0.935;
        drag.velX *= 0.92;
        drag.tiltOffsetX += (0 - drag.tiltOffsetX) * 0.02;
        drag.tiltOffsetZ += (0 - drag.tiltOffsetZ) * 0.02;
        if (Math.abs(drag.velY) > 0.0005) {
          onOrbitNudgeRef.current?.(drag.velY * 0.65);
        }
      }

      // Gentle breathing tilt on planet + rings
      world.rotation.x = baseTiltX + Math.sin(elapsedTotal * 0.45) * 0.035 + drag.tiltOffsetX;
      world.rotation.z = baseTiltZ + Math.cos(elapsedTotal * 0.32) * 0.028 + drag.tiltOffsetZ;

      // Dual moons orbiting clearly around the rings
      moonPivot.rotation.y += 0.38 * dt;
      outerMoonPivot.rotation.y -= 0.22 * dt;

      // Keplerian ring dust particles (inner orbit faster than outer)
      const dustAttr = dustGeometry.getAttribute('position') as THREE.BufferAttribute;
      const dustArr = dustAttr.array as Float32Array;
      for (let i = 0; i < dustCount; i += 1) {
        dustAngles[i] += dustSpeeds[i] * dt;
        const r = dustRadii[i];
        dustArr[i * 3] = Math.cos(dustAngles[i]) * r;
        dustArr[i * 3 + 1] = dustHeights[i];
        dustArr[i * 3 + 2] = Math.sin(dustAngles[i]) * r;
      }
      dustAttr.needsUpdate = true;

      // Living starfield & subtle constellation drift + pulse
      starFieldGroup.rotation.y = elapsedTotal * 0.024;
      starFieldGroup.rotation.x = Math.sin(elapsedTotal * 0.14) * 0.025;
      constellationMat.opacity = 0.11 + 0.07 * (0.5 + 0.5 * Math.sin(elapsedTotal * 0.9));

      // Shooting stars (meteors)
      for (const m of meteors) {
        if (!m.active) {
          m.cooldown -= dt;
          if (m.cooldown <= 0) spawnMeteor(m);
        } else {
          m.age += dt;
          const p = m.age / m.duration;
          if (p >= 1) {
            m.active = false;
            m.material.opacity = 0;
            m.cooldown = 2.6 + random() * 4.5;
          } else {
            const dist = m.speed * m.age;
            const headX = m.origin.x + m.dir.x * dist;
            const headY = m.origin.y + m.dir.y * dist;
            const headZ = m.origin.z + m.dir.z * dist;
            const tailLen = m.length * (0.4 + 0.6 * Math.sin(p * Math.PI));
            const attr = m.geometry.getAttribute('position') as THREE.BufferAttribute;
            const arr = attr.array as Float32Array;
            arr[0] = headX;
            arr[1] = headY;
            arr[2] = headZ;
            arr[3] = headX - m.dir.x * tailLen;
            arr[4] = headY - m.dir.y * tailLen;
            arr[5] = headZ - m.dir.z * tailLen;
            attr.needsUpdate = true;
            m.material.opacity = Math.sin(p * Math.PI) * 0.88;
          }
        }
      }

      // Smooth cursor parallax
      target.x = pointer.x * 0.48;
      target.y = 0.25 + pointer.y * 0.24;
      camera.position.x += (target.x - camera.position.x) * 0.045;
      camera.position.y += (target.y - camera.position.y) * 0.045;
      camera.lookAt(0, 0, 0);

      render();
      frameId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (disposed || reduceMotion || !inView || frameId) return;
      lastNow = performance.now();
      frameId = window.requestAnimationFrame(loop);
    };

    if (reduceMotion) {
      planet.rotation.y = 0.6;
      render();
    } else {
      const visibility = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView) startLoop();
          else {
            window.cancelAnimationFrame(frameId);
            frameId = 0;
          }
        },
        { threshold: 0 },
      );
      visibility.observe(stage);
      disposables.push({ dispose: () => visibility.disconnect() });
      startLoop();
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      canvas.removeEventListener('pointerdown', handleCanvasPointerDown);
      canvas.removeEventListener('pointermove', handleCanvasPointerMove);
      canvas.removeEventListener('pointerup', handleCanvasPointerUp);
      canvas.removeEventListener('pointercancel', handleCanvasPointerUp);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      canvas.classList.remove('ready', 'dragging');
    };
  }, []);

  return <canvas ref={canvasRef} className="planet-canvas" aria-hidden="true" />;
}
