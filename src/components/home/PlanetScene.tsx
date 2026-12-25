'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PlanetSceneProps {
  onReady?: () => void;
}

/**
 * The Night Atlas hero centerpiece: a slowly rotating ringed world with a
 * sparse starfield and a tiny moon. Everything is generated in code.
 */
export default function PlanetScene({ onReady }: PlanetSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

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
    renderer.toneMappingExposure = 0.95;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.25, 10.8);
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

    /* Stars */
    const starCount = 1400;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const colorWarm = new THREE.Color('#f0e4d1');
    const colorGold = new THREE.Color('#d2b18a');
    const colorCool = new THREE.Color('#d9d9e0');
    for (let i = 0; i < starCount; i += 1) {
      starPositions[i * 3] = (random() - 0.5) * 38;
      starPositions[i * 3 + 1] = (random() - 0.5) * 26;
      starPositions[i * 3 + 2] = -30 + random() * 28;
      const pick = random();
      const color = pick < 0.7 ? colorWarm : pick < 0.93 ? colorGold : colorCool;
      const brightness = 0.35 + random() * 0.55;
      starColors[i * 3] = color.r * brightness;
      starColors[i * 3 + 1] = color.g * brightness;
      starColors[i * 3 + 2] = color.b * brightness;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMaterial = new THREE.PointsMaterial({
      size: 0.048,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    disposables.push(starGeometry, starMaterial);

    /* Planet texture */
    const planetCanvas = document.createElement('canvas');
    planetCanvas.width = 1024;
    planetCanvas.height = 512;
    const tex = planetCanvas.getContext('2d');
    if (!tex) {
      renderer.dispose();
      return;
    }
    const base = tex.createLinearGradient(0, 0, 0, 512);
    base.addColorStop(0, '#d9c29c');
    base.addColorStop(0.26, '#bd9f77');
    base.addColorStop(0.5, '#a17e59');
    base.addColorStop(0.74, '#7e5d41');
    base.addColorStop(1, '#4d3626');
    tex.fillStyle = base;
    tex.fillRect(0, 0, 1024, 512);
    const bandPalette = [
      'rgba(246,230,205,',
      'rgba(208,178,136,',
      'rgba(176,143,101,',
      'rgba(139,107,75,',
      'rgba(232,213,184,',
      'rgba(94,66,46,',
    ];
    for (let i = 0; i < 68; i += 1) {
      const y = random() * 512;
      const h = 2 + random() * 28;
      const alpha = 0.1 + random() * 0.27;
      const color = bandPalette[Math.floor(random() * bandPalette.length)];
      tex.fillStyle = `${color}${alpha.toFixed(3)})`;
      tex.beginPath();
      for (let x = 0; x <= 1024; x += 16) {
        const wave = Math.sin(x * 0.011 + i * 0.7) * 4 + Math.sin(x * 0.031 + i) * 1.5;
        if (x === 0) tex.moveTo(x, y + wave);
        else tex.lineTo(x, y + wave);
      }
      for (let x = 1024; x >= 0; x -= 16) {
        const wave = Math.sin(x * 0.011 + i * 0.7) * 4 + Math.cos(x * 0.03 + i) * 2;
        tex.lineTo(x, y + h + wave);
      }
      tex.closePath();
      tex.fill();
    }
    for (let i = 0; i < 520; i += 1) {
      tex.globalAlpha = 0.035 + random() * 0.075;
      tex.fillStyle = random() > 0.5 ? '#fff2dc' : '#4e3826';
      tex.fillRect(random() * 1024, random() * 512, 24 + random() * 180, 0.5 + random() * 2.2);
    }
    tex.globalAlpha = 1;
    const planetTexture = new THREE.CanvasTexture(planetCanvas);
    planetTexture.colorSpace = THREE.SRGBColorSpace;
    planetTexture.wrapS = THREE.RepeatWrapping;
    planetTexture.anisotropy = 8;
    disposables.push(planetTexture);

    /* Ring texture */
    const ringCanvas = document.createElement('canvas');
    ringCanvas.width = 1024;
    ringCanvas.height = 1024;
    const rtex = ringCanvas.getContext('2d');
    if (!rtex) {
      renderer.dispose();
      return;
    }
    const cx = 512;
    for (let radius = 288; radius <= 506; radius += 1.1) {
      const t = (radius - 288) / 218;
      let alpha = 0.03 + 0.16 * Math.pow(Math.sin(Math.PI * t), 0.8) * (0.5 + 0.5 * random());
      if (t > 0.36 && t < 0.455) alpha *= 0.12;
      if (t > 0.15 && t < 0.22) alpha *= 1.8;
      if (t > 0.79) alpha *= Math.max(0.05, (1 - t) * 4.5);
      rtex.strokeStyle = `rgba(232,212,180,${alpha.toFixed(3)})`;
      rtex.lineWidth = 1.4;
      rtex.beginPath();
      rtex.arc(cx, cx, radius, 0, Math.PI * 2);
      rtex.stroke();
    }
    const ringTexture = new THREE.CanvasTexture(ringCanvas);
    ringTexture.colorSpace = THREE.SRGBColorSpace;
    disposables.push(ringTexture);

    /* World */
    const world = new THREE.Group();
    world.rotation.x = 0.62;
    world.rotation.z = -0.3;
    scene.add(world);

    const planetGeometry = new THREE.SphereGeometry(1.32, 96, 96);
    const planetMaterial = new THREE.MeshStandardMaterial({
      map: planetTexture,
      roughness: 0.78,
      metalness: 0.02,
    });
    const planet = new THREE.Mesh(planetGeometry, planetMaterial);
    world.add(planet);
    disposables.push(planetGeometry, planetMaterial);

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

    const moonPivot = new THREE.Group();
    moonPivot.rotation.y = 0.8;
    world.add(moonPivot);
    const moonGeometry = new THREE.SphereGeometry(0.065, 24, 24);
    const moonMaterial = new THREE.MeshBasicMaterial({ color: 0xe7d5b8 });
    const moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.position.set(3.32, 0, 0);
    moonPivot.add(moon);
    disposables.push(moonGeometry, moonMaterial);

    const ambient = new THREE.AmbientLight(0x8a7862, 1.05);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xfff1d8, 2.3);
    keyLight.position.set(5, 4.5, 6.5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0xffb58c, 11, 28, 2);
    fillLight.position.set(-4.5, -3.2, 4.5);
    scene.add(fillLight);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0.25 };
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    }

    let frameId = 0;
    let disposed = false;
    let inView = true;
    let start = performance.now();
    const render = () => renderer.render(scene, camera);

    const resize = () => {
      if (disposed) return;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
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
      const elapsed = (now - start) / 1000;
      planet.rotation.y += 0.0014;
      planet.rotation.z = Math.sin(elapsed * 0.12) * 0.01;
      moonPivot.rotation.y = 0.8 + elapsed * 0.06;
      stars.rotation.y = elapsed * 0.004;
      target.x = pointer.x * 0.35;
      target.y = 0.25 + pointer.y * 0.18;
      camera.position.x += (target.x - camera.position.x) * 0.035;
      camera.position.y += (target.y - camera.position.y) * 0.035;
      camera.lookAt(0, 0, 0);
      render();
      frameId = window.requestAnimationFrame(loop);
    };
    const startLoop = () => {
      if (disposed || reduceMotion || !inView || frameId) return;
      frameId = window.requestAnimationFrame(loop);
    };

    if (reduceMotion) {
      planet.rotation.y = 0.6;
      render();
    } else {
      const visibility = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView) {
            start = performance.now();
            startLoop();
          } else {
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
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      canvas.classList.remove('ready');
    };
  }, []);

  return <canvas ref={canvasRef} className="planet-canvas" aria-hidden="true" />;
}
