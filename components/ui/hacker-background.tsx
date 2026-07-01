"use client";

import { useEffect, useRef } from "react";

interface HackerBackgroundProps {
  color?: string;
  fontSize?: number;
  speed?: number;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

export function HackerBackground({
  color = "#0F0",
  fontSize = 14,
  speed = 1,
  className = "",
}: HackerBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const cols = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -50);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const interval = 50 / Math.max(speed, 0.1);
    let lastTime = 0;

    const draw = (timestamp: number) => {
      animId = requestAnimationFrame(draw);
      if (timestamp - lastTime < interval) return;
      lastTime = timestamp;

      // fade trail — lighter so chars stay bright longer
      ctx.fillStyle = "rgba(0,0,0,0.04)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * fontSize;
        if (y < 0) {
          drops[i]++;
          continue;
        }

        // leading char — bright
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
          CHARS[Math.floor(Math.random() * CHARS.length)],
          i * fontSize,
          y,
        );

        // body char — themed color
        ctx.fillStyle = color;
        const prevY = (drops[i] - 1) * fontSize;
        if (prevY > 0) {
          ctx.fillText(
            CHARS[Math.floor(Math.random() * CHARS.length)],
            i * fontSize,
            prevY,
          );
        }

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [color, fontSize, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
    />
  );
}
