// src/components/public/ConfettiEffect.tsx
'use client';

import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface ConfettiHandle {
  fire: () => void;
}

export const ConfettiEffect = forwardRef<ConfettiHandle>(function ConfettiEffect(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);

  useImperativeHandle(ref, () => ({
    fire() {
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = ['#D48A78', '#8B4A3E', '#F2D5B8', '#E9B9AD', '#C97B6B', '#FFFDF9'];
      const pieces = Array.from({ length: 120 }).map(() => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height * 0.4,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.5 + Math.random() * 3.8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.14,
      }));

      if (frameRef.current) cancelAnimationFrame(frameRef.current);

      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = 0;
        for (const p of pieces) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.y < canvas.height + 20) active++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
        if (active > 0) {
          frameRef.current = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      };

      frameRef.current = requestAnimationFrame(tick);
    },
  }));

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[100]"
    />
  );
});