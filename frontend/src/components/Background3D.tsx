"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export default function Background3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      initParticles();
    };
    window.addEventListener("resize", handleResize);

    const isDark = resolvedTheme === "dark" || !resolvedTheme;
    // Base particle color adapts to theme
    const pColor = isDark ? "255, 255, 255" : "10, 10, 10"; 

    class Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      size: number;

      constructor() {
        this.x = (Math.random() - 0.5) * 2000;
        this.y = (Math.random() - 0.5) * 2000;
        this.z = Math.random() * 2000;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.vz = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 1.5 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        // Wrap around 3D space
        if (this.x > 1000) this.x = -1000;
        if (this.x < -1000) this.x = 1000;
        if (this.y > 1000) this.y = -1000;
        if (this.y < -1000) this.y = 1000;
        if (this.z > 2000) this.z = 0;
        if (this.z < 0) this.z = 2000;
      }
      
      draw() {
        if (!ctx) return;
        const focalLength = 400;
        const scale = focalLength / (focalLength + this.z);
        const x2d = this.x * scale + w / 2;
        const y2d = this.y * scale + h / 2;

        ctx.beginPath();
        ctx.arc(x2d, y2d, this.size * scale * 2, 0, Math.PI * 2);
        // Alpha decreases as particle moves further back in Z space
        const alpha = Math.max(0, 1 - this.z / 2000);
        ctx.fillStyle = `rgba(${pColor}, ${alpha * 0.7})`;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const numParticles = window.innerWidth > 768 ? 160 : 60;
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dz = p1.z - p2.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Connect particles if they are close in 3D space
          if (dist < 250) {
            const focalLength = 400;
            const scale1 = focalLength / (focalLength + p1.z);
            const scale2 = focalLength / (focalLength + p2.z);
            const x1_2d = p1.x * scale1 + w / 2;
            const y1_2d = p1.y * scale1 + h / 2;
            const x2_2d = p2.x * scale2 + w / 2;
            const y2_2d = p2.y * scale2 + h / 2;

            // Opacity based on distance and depth
            const alpha = (1 - dist / 250) * Math.max(0, 1 - (p1.z + p2.z) / 4000);
            
            ctx.beginPath();
            ctx.moveTo(x1_2d, y1_2d);
            ctx.lineTo(x2_2d, y2_2d);
            
            // Antigravity theme dynamic gradient line
            const gradient = ctx.createLinearGradient(x1_2d, y1_2d, x2_2d, y2_2d);
            gradient.addColorStop(0, `rgba(59, 130, 246, ${alpha})`); // Tailwind blue-500
            gradient.addColorStop(1, `rgba(6, 182, 212, ${alpha})`); // Tailwind cyan-500
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.2 * ((scale1 + scale2) / 2);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    initParticles();
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/40 via-slate-900/80 to-background dark:from-sky-900/20 dark:via-[#020617] dark:to-background">
      <canvas ref={canvasRef} className="w-full h-full block mix-blend-screen" />
      {/* Smooth fade overlay to blend into the rest of the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
    </div>
  );
}
