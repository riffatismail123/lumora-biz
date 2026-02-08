"use client";

import { useEffect, useRef } from "react";

type SilkProps = {
  speed?: number;
  noiseIntensity?: number;
};

export default function Silk({
  speed = 3,
  noiseIntensity = 0.6,
}: SilkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);

    let t = 0;

    const render = () => {
      t += 0.01 * speed;

      ctx.clearRect(0, 0, width, height);

      const step = 40;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        for (let y = 0; y < height; y += step) {
          const noise =
            Math.sin(x * 0.01 + t) +
            Math.cos(y * 0.01 + t * 1.2);

          const offset = noise * step * noiseIntensity;

          if (y === 0) ctx.moveTo(x + offset, y);
          else ctx.lineTo(x + offset, y);
        }
        ctx.strokeStyle = "rgba(120, 255, 255, 0.05)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, [speed, noiseIntensity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-70"
    />
  );
}
