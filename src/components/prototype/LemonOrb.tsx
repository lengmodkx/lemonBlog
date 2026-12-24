'use client';

import { useEffect, useRef } from 'react';

type OrbPoint = {
  x: number;
  y: number;
  z: number;
  size: number;
  tone: number;
};

type ScreenPoint = {
  x: number;
  y: number;
  z: number;
  radius: number;
  alpha: number;
};

type DustPoint = {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
};

/**
 * A lightweight canvas "signal sphere" for the Ember Orange prototype.
 * No Three.js dependency: a fibonacci sphere, pre-computed edges and a soft
 * parallax response to the pointer. Animation pauses when it leaves the viewport.
 */
export default function LemonOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.matchMedia('(max-width: 767px)').matches;
    const count = isSmall ? 170 : 360;
    const radiusThreshold = isSmall ? 0.27 : 0.205;

    const points: OrbPoint[] = Array.from({ length: count }, (_, index) => {
      const y = 1 - (index / (count - 1)) * 2;
      const radial = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = index * 2.399963229728653;
      const tone = Math.sin(index * 12.9898) * 43758.5453;
      return {
        x: Math.cos(theta) * radial * 1.08,
        y: y * 0.96,
        z: Math.sin(theta) * radial,
        size: 0.7 + (tone - Math.floor(tone)) * 1.5,
        tone: tone - Math.floor(tone),
      };
    });

    const edges: Array<[number, number]> = [];
    for (let a = 0; a < count; a += 1) {
      for (let b = a + 1; b < count; b += 1) {
        const dx = points[a].x - points[b].x;
        const dy = points[a].y - points[b].y;
        const dz = points[a].z - points[b].z;
        if (dx * dx + dy * dy + dz * dz < radiusThreshold * radiusThreshold) {
          edges.push([a, b]);
        }
      }
    }

    const dust: DustPoint[] = Array.from({ length: isSmall ? 20 : 46 }, (_, index) => {
      const seed = Math.sin(index * 91.17 + 5.3) * 43758.5453;
      const seed2 = Math.sin(index * 17.31 + 2.1) * 9631.331;
      const seed3 = Math.sin(index * 31.77 + 9.2) * 1531.723;
      return {
        x: seed - Math.floor(seed),
        y: seed2 - Math.floor(seed2),
        size: 0.6 + (seed3 - Math.floor(seed3)) * 1.6,
        phase: seed3 * Math.PI * 2,
        speed: 0.3 + (seed - Math.floor(seed)) * 0.7,
      };
    });

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frameId = 0;
    let inView = true;
    let running = false;
    let lastTime = 0;
    let rotationY = 0.55;
    const tiltX = -0.18;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const projected: ScreenPoint[] = points.map(() => ({
      x: 0,
      y: 0,
      z: 0,
      radius: 0,
      alpha: 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const draw = (time: number) => {
      if (!width || !height) return;

      const delta = lastTime === 0 ? 1 : Math.min(2.5, (time - lastTime) / 16.6667);
      lastTime = time;

      if (!reduceMotion) {
        rotationY += delta * 0.0019;
        smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, delta * 0.035);
        smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, delta * 0.035);
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * (isSmall ? 0.365 : 0.385);
      const currentTilt = tiltX - smoothPointerY * 0.16;
      const currentRotation = rotationY + smoothPointerX * 0.34;
      const sinY = Math.sin(currentRotation);
      const cosY = Math.cos(currentRotation);
      const sinX = Math.sin(currentTilt);
      const cosX = Math.cos(currentTilt);

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';

      for (let index = 0; index < count; index += 1) {
        const point = points[index];
        const x1 = point.x * cosY + point.z * sinY;
        const z1 = -point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        const perspective = 1 / (1 - z2 * 0.17);
        const depth = (z2 + 1) / 2;
        const screen = projected[index];
        screen.x = cx + x1 * radius * perspective;
        screen.y = cy + y2 * radius * perspective;
        screen.z = z2;
        screen.radius = point.size * (0.62 + depth * 0.86);
        screen.alpha = 0.1 + depth * 0.86;
      }

      // Constellation lines first, then points sit on top.
      for (let index = 0; index < edges.length; index += 1) {
        const [a, b] = edges[index];
        const p1 = projected[a];
        const p2 = projected[b];
        const depth = (p1.z + p2.z) * 0.5;
        if (depth < -0.35) continue;
        ctx.strokeStyle = `rgba(255, 93, 46, ${0.035 + (depth + 0.35) * 0.115})`;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      // Orbiting halo: two tilted rings give the sphere a bit more motion.
      if (!isSmall) {
        for (let ringIndex = 0; ringIndex < 2; ringIndex += 1) {
          const ringRadius = 1.15 + ringIndex * 0.14;
          const ringTilt = 0.98 + ringIndex * 0.24;
          ctx.beginPath();
          for (let step = 0; step <= 110; step += 1) {
            const angle = (step / 110) * Math.PI * 2;
            const rawX = Math.cos(angle) * ringRadius;
            const rawZ = Math.sin(angle) * ringRadius;
            const rawY = Math.sin(angle + ringIndex) * 0.07;
            const x1 = rawX * cosY + rawZ * sinY;
            const z1 = -rawX * sinY + rawZ * cosY;
            const y2 = rawY * Math.cos(ringTilt) - z1 * Math.sin(ringTilt);
            const z2 = rawY * Math.sin(ringTilt) + z1 * Math.cos(ringTilt);
            const px = cx + x1 * radius * (1 / (1 - z2 * 0.17));
            const py = cy + y2 * radius * (1 / (1 - z2 * 0.17));
            if (step === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = ringIndex === 0 ? 'rgba(255, 93, 46, 0.18)' : 'rgba(243, 239, 230, 0.1)';
          ctx.lineWidth = ringIndex === 0 ? 1 : 0.7;
          ctx.stroke();
        }
      }

      for (let index = 0; index < count; index += 1) {
        const screen = projected[index];
        const point = points[index];
        const color = point.tone > 0.92 ? '243, 239, 230' : '255, 93, 46';

        ctx.fillStyle = `rgba(${color}, ${screen.alpha * 0.12})`;
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, screen.radius * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${color}, ${screen.alpha})`;
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, screen.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const seconds = time / 1000;
      for (let index = 0; index < dust.length; index += 1) {
        const dot = dust[index];
        const px = cx + (dot.x - 0.5) * width * 0.92 + Math.sin(seconds * 0.11 * dot.speed + dot.phase) * 16;
        const py = cy + (dot.y - 0.5) * height * 0.88 + Math.cos(seconds * 0.09 * dot.speed + dot.phase) * 12;
        const twinkle = 0.3 + ((Math.sin(seconds * 0.7 * dot.speed + dot.phase) + 1) / 2) * 0.45;
        ctx.fillStyle = `rgba(255, 93, 46, ${twinkle * 0.42})`;
        ctx.beginPath();
        ctx.arc(px, py, dot.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      if (!inView) {
        running = false;
        return;
      }
      draw(time);
      frameId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || reduceMotion || !inView) return;
      running = true;
      lastTime = 0;
      frameId = window.requestAnimationFrame(tick);
    };

    resize();

    if (reduceMotion) {
      draw(0);
    } else {
      start();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(0);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? false;
      if (inView) start();
    });
    intersectionObserver.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="lp-orb-canvas" aria-hidden="true" />;
}
