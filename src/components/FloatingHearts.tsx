"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  type: "heart" | "sparkle" | "dot";
  color: string;
  life: number;
  maxLife: number;
}

const PASTEL_COLORS = [
  "rgba(231, 111, 113, 0.45)", // Soft Warm Rose
  "rgba(244, 162, 161, 0.55)", // Soft Blush Pink
  "rgba(224, 122, 95, 0.45)",  // Coral Rose
  "rgba(244, 162, 97, 0.45)",  // Warm Honey Gold
  "rgba(214, 137, 160, 0.5)",  // Soft Mauve Pink
];

export default function FloatingHearts({ intensity = 1 }: { intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);

  const createParticle = useCallback(
    (canvas: HTMLCanvasElement): Particle => {
      const types: Particle["type"][] = ["heart", "sparkle", "dot"];
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + 10 + Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(0.3 + Math.random() * 0.6) * intensity,
        size: 7 + Math.random() * 14,
        opacity: 0.3 + Math.random() * 0.45,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type: types[Math.floor(Math.random() * types.length)],
        color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
        life: 0,
        maxLife: 320 + Math.random() * 220,
      };
    },
    [intensity]
  );

  const drawHeart = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ) => {
    const s = size / 15;
    ctx.beginPath();
    ctx.moveTo(x, y + s * 4);
    ctx.bezierCurveTo(x, y, x - s * 7, y, x - s * 7, y + s * 4);
    ctx.bezierCurveTo(x - s * 7, y + s * 8, x, y + s * 12, x, y + s * 15);
    ctx.bezierCurveTo(x, y + s * 12, x + s * 7, y + s * 8, x + s * 7, y + s * 4);
    ctx.bezierCurveTo(x + s * 7, y, x, y, x, y + s * 4);
    ctx.fill();
  };

  const drawSparkle = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number
  ) => {
    const s = size * 0.5;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * s, y + Math.sin(angle) * s);
    }
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const maxParticles = Math.floor(20 * intensity);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (particlesRef.current.length < maxParticles && Math.random() < 0.05 * intensity) {
        particlesRef.current.push(createParticle(canvas));
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx + Math.sin(p.life * 0.01) * 0.3;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.life++;

        const lifeRatio = p.life / p.maxLife;
        const fadeIn = Math.min(p.life / 30, 1);
        const fadeOut = lifeRatio > 0.7 ? 1 - (lifeRatio - 0.7) / 0.3 : 1;
        const alpha = p.opacity * fadeIn * fadeOut;

        if (alpha <= 0 || p.y < -20) return false;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = alpha;

        if (p.type === "heart") {
          ctx.fillStyle = p.color;
          drawHeart(ctx, 0, -p.size / 2, p.size);
        } else if (p.type === "sparkle") {
          ctx.strokeStyle = p.color;
          drawSparkle(ctx, 0, 0, p.size);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
        return true;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [createParticle, intensity]);

  return (
    <motion.canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  );
}
