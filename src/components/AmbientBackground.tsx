'use client';

import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  alphaSpeed: number;
}

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  wingAngle: number;
  wingSpeed: number;
  size: number;
}

export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize Petals
    const petals: Petal[] = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 8 + Math.random() * 10,
      speedY: 0.3 + Math.random() * 0.7,
      speedX: -0.3 + Math.random() * 0.6,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      opacity: 0.4 + Math.random() * 0.4,
    }));

    // Initialize Twinkling Stars
    const stars: Star[] = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1 + Math.random() * 2.5,
      alpha: Math.random(),
      alphaSpeed: 0.005 + Math.random() * 0.015,
    }));

    // Initialize Slow Butterflies
    const butterflies: Butterfly[] = Array.from({ length: 5 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.4,
      wingAngle: 0,
      wingSpeed: 0.15 + Math.random() * 0.1,
      size: 12 + Math.random() * 6,
    }));

    // Mouse tracking for subtle parallax effect
    let mouseX = width / 2;
    let mouseY = height / 2;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let time = 0;

    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Dreamy Gradient Background with moving Blob Glows
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#FFF9FB');
      bgGrad.addColorStop(0.5, '#FADADD');
      bgGrad.addColorStop(1, '#FFF5F8');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Aurora Blobs
      const blob1X = width * 0.2 + Math.sin(time * 0.8) * 80;
      const blob1Y = height * 0.3 + Math.cos(time * 0.5) * 60;
      const grad1 = ctx.createRadialGradient(blob1X, blob1Y, 10, blob1X, blob1Y, 350);
      grad1.addColorStop(0, 'rgba(247, 200, 216, 0.45)');
      grad1.addColorStop(1, 'rgba(255, 249, 251, 0)');
      ctx.fillStyle = grad1;
      ctx.beginPath();
      ctx.arc(blob1X, blob1Y, 350, 0, Math.PI * 2);
      ctx.fill();

      const blob2X = width * 0.8 + Math.cos(time * 0.6) * 100;
      const blob2Y = height * 0.7 + Math.sin(time * 0.7) * 80;
      const grad2 = ctx.createRadialGradient(blob2X, blob2Y, 10, blob2X, blob2Y, 400);
      grad2.addColorStop(0, 'rgba(244, 166, 193, 0.35)');
      grad2.addColorStop(1, 'rgba(255, 249, 251, 0)');
      ctx.fillStyle = grad2;
      ctx.beginPath();
      ctx.arc(blob2X, blob2Y, 400, 0, Math.PI * 2);
      ctx.fill();

      // Gold Accent Blob
      const blob3X = width * 0.5 + Math.sin(time * 0.4) * 120;
      const blob3Y = height * 0.5 + Math.cos(time * 0.6) * 90;
      const grad3 = ctx.createRadialGradient(blob3X, blob3Y, 5, blob3X, blob3Y, 250);
      grad3.addColorStop(0, 'rgba(232, 200, 114, 0.18)');
      grad3.addColorStop(1, 'rgba(255, 249, 251, 0)');
      ctx.fillStyle = grad3;
      ctx.beginPath();
      ctx.arc(blob3X, blob3Y, 250, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Twinkling Stars & Sparkles
      stars.forEach((s) => {
        s.alpha += s.alphaSpeed;
        if (s.alpha > 1 || s.alpha < 0.1) s.alphaSpeed = -s.alphaSpeed;
        ctx.fillStyle = `rgba(232, 200, 114, ${Math.max(0, s.alpha * 0.8)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw Floating Rose Petals
      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time + p.y * 0.01) * 0.3;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 20) p.y = -20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = `rgba(244, 166, 193, ${p.opacity})`;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-p.size / 2, -p.size, -p.size, p.size / 3, 0, p.size);
        ctx.bezierCurveTo(p.size, p.size / 3, p.size / 2, -p.size, 0, 0);
        ctx.fill();
        ctx.restore();
      });

      // 4. Draw Slow Floating Butterflies
      butterflies.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;
        b.wingAngle += b.wingSpeed;

        // Soft attraction to mouse
        const dx = mouseX - b.x;
        const dy = mouseY - b.y;
        b.vx += dx * 0.00003;
        b.vy += dy * 0.00003;

        // Friction / Speed limit
        b.vx *= 0.99;
        b.vy *= 0.99;

        if (b.x < 0 || b.x > width) b.vx = -b.vx;
        if (b.y < 0 || b.y > height) b.vy = -b.vy;

        ctx.save();
        ctx.translate(b.x, b.y);
        const angle = Math.atan2(b.vy, b.vx);
        ctx.rotate(angle + Math.PI / 2);

        const wingScale = Math.sin(b.wingAngle);
        ctx.fillStyle = 'rgba(232, 200, 114, 0.75)';

        // Left Wing
        ctx.beginPath();
        ctx.ellipse(-b.size * 0.4 * Math.abs(wingScale), 0, b.size * 0.6 * Math.abs(wingScale), b.size * 0.8, -0.2, 0, Math.PI * 2);
        ctx.fill();

        // Right Wing
        ctx.beginPath();
        ctx.ellipse(b.size * 0.4 * Math.abs(wingScale), 0, b.size * 0.6 * Math.abs(wingScale), b.size * 0.8, 0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};
