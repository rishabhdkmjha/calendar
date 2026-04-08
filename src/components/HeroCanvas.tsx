"use client";
import { useEffect, useRef } from "react";
import type { Theme } from "@/lib/types";

interface Props {
  theme: Theme;
  month: number;
}

export default function HeroCanvas({ theme, month }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const W = parent.offsetWidth || 400;
    const H = parent.offsetHeight || 280;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const p = theme.palette;

    ctx.clearRect(0, 0, W, H);

    switch (theme.scene) {
      case "mountain": {
        const sky = ctx.createLinearGradient(0, 0, 0, H * 0.65);
        sky.addColorStop(0, p[0]);
        sky.addColorStop(1, p[1]);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        // Far mountains
        ctx.fillStyle = p[1];
        ctx.beginPath();
        ctx.moveTo(0, H * 0.75);
        ctx.lineTo(W * 0.12, H * 0.38);
        ctx.lineTo(W * 0.28, H * 0.6);
        ctx.lineTo(W * 0.42, H * 0.28);
        ctx.lineTo(W * 0.58, H * 0.52);
        ctx.lineTo(W * 0.73, H * 0.18);
        ctx.lineTo(W * 0.88, H * 0.44);
        ctx.lineTo(W, H * 0.34);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.fill();
        // Snow caps
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.beginPath();
        ctx.moveTo(W * 0.73, H * 0.18);
        ctx.lineTo(W * 0.68, H * 0.32);
        ctx.lineTo(W * 0.78, H * 0.32);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(W * 0.42, H * 0.28);
        ctx.lineTo(W * 0.38, H * 0.38);
        ctx.lineTo(W * 0.46, H * 0.38);
        ctx.fill();
        // Near ground
        ctx.fillStyle = p[3];
        ctx.beginPath();
        ctx.moveTo(0, H * 0.78);
        ctx.lineTo(W * 0.25, H * 0.62);
        ctx.lineTo(W * 0.5, H * 0.72);
        ctx.lineTo(W * 0.75, H * 0.58);
        ctx.lineTo(W, H * 0.68);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.fill();
        // Foreground
        ctx.fillStyle = p[4];
        ctx.beginPath();
        ctx.moveTo(0, H * 0.88);
        ctx.quadraticCurveTo(W * 0.3, H * 0.82, W * 0.6, H * 0.88);
        ctx.quadraticCurveTo(W * 0.8, H * 0.92, W, H * 0.86);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.fill();
        break;
      }
      case "lavender": {
        const sky = ctx.createLinearGradient(0, 0, 0, H * 0.5);
        sky.addColorStop(0, p[0]);
        sky.addColorStop(1, p[1]);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        // Rolling hills
        ctx.fillStyle = p[2];
        ctx.beginPath();
        ctx.moveTo(-10, H * 0.65);
        ctx.quadraticCurveTo(W * 0.25, H * 0.42, W * 0.5, H * 0.58);
        ctx.quadraticCurveTo(W * 0.75, H * 0.72, W + 10, H * 0.6);
        ctx.lineTo(W + 10, H);
        ctx.lineTo(-10, H);
        ctx.fill();
        // Lavender stalks
        for (let i = 0; i < 22; i++) {
          const x = (i / 21) * W;
          const base = H * 0.7 + Math.sin(i * 0.7) * 20;
          const h = 35 + Math.sin(i * 1.1) * 12;
          ctx.strokeStyle = p[0];
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, base);
          ctx.lineTo(x + Math.sin(i) * 5, base - h);
          ctx.stroke();
          ctx.fillStyle = p[1];
          ctx.beginPath();
          ctx.ellipse(x + Math.sin(i) * 5, base - h, 3, 8, 0.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = p[3];
        ctx.beginPath();
        ctx.moveTo(-10, H * 0.85);
        ctx.quadraticCurveTo(W * 0.4, H * 0.78, W + 10, H * 0.85);
        ctx.lineTo(W + 10, H);
        ctx.lineTo(-10, H);
        ctx.fill();
        break;
      }
      case "forest": {
        ctx.fillStyle = p[4];
        ctx.fillRect(0, 0, W, H);
        const skyG = ctx.createLinearGradient(0, 0, 0, H * 0.4);
        skyG.addColorStop(0, p[0]);
        skyG.addColorStop(1, p[1]);
        ctx.fillStyle = skyG;
        ctx.fillRect(0, 0, W, H * 0.45);
        // Background trees
        for (let i = 0; i < 10; i++) {
          const x = (i / 9) * W + (i % 2 === 0 ? 10 : -10);
          const baseY = H * 0.72;
          const treeH = H * 0.35 + (i % 3) * 20;
          ctx.fillStyle = i % 2 === 0 ? p[1] : p[0];
          ctx.beginPath();
          ctx.moveTo(x, baseY);
          ctx.lineTo(x - 28, baseY - treeH * 0.5);
          ctx.lineTo(x - 18, baseY - treeH * 0.5);
          ctx.lineTo(x - 24, baseY - treeH * 0.75);
          ctx.lineTo(x - 14, baseY - treeH * 0.75);
          ctx.lineTo(x, baseY - treeH);
          ctx.lineTo(x + 14, baseY - treeH * 0.75);
          ctx.lineTo(x + 24, baseY - treeH * 0.75);
          ctx.lineTo(x + 18, baseY - treeH * 0.5);
          ctx.lineTo(x + 28, baseY - treeH * 0.5);
          ctx.fill();
        }
        ctx.fillStyle = p[2];
        ctx.fillRect(0, H * 0.72, W, H * 0.28);
        // Path
        ctx.fillStyle = p[3];
        ctx.beginPath();
        ctx.moveTo(W * 0.42, H);
        ctx.quadraticCurveTo(W * 0.44, H * 0.85, W * 0.5, H * 0.72);
        ctx.lineTo(W * 0.58, H * 0.72);
        ctx.quadraticCurveTo(W * 0.56, H * 0.85, W * 0.58, H);
        ctx.fill();
        break;
      }
      case "sunset": {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, p[0]);
        g.addColorStop(0.4, p[1]);
        g.addColorStop(0.7, p[2]);
        g.addColorStop(1, p[3]);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        // Sun glow
        const sunG = ctx.createRadialGradient(W * 0.65, H * 0.32, 0, W * 0.65, H * 0.32, 80);
        sunG.addColorStop(0, "rgba(255,220,100,0.95)");
        sunG.addColorStop(0.4, "rgba(255,160,50,0.4)");
        sunG.addColorStop(1, "rgba(255,100,30,0)");
        ctx.fillStyle = sunG;
        ctx.beginPath();
        ctx.arc(W * 0.65, H * 0.32, 80, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,200,80,0.9)";
        ctx.beginPath();
        ctx.arc(W * 0.65, H * 0.32, 28, 0, Math.PI * 2);
        ctx.fill();
        // Horizon silhouette
        ctx.fillStyle = p[0];
        ctx.beginPath();
        ctx.moveTo(0, H * 0.62);
        ctx.lineTo(W * 0.15, H * 0.44);
        ctx.lineTo(W * 0.3, H * 0.55);
        ctx.lineTo(W * 0.48, H * 0.38);
        ctx.lineTo(W * 0.62, H * 0.5);
        ctx.lineTo(W * 0.78, H * 0.42);
        ctx.lineTo(W, H * 0.52);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.fill();
        // Water reflection
        ctx.fillStyle = "rgba(255,160,80,0.18)";
        ctx.fillRect(W * 0.5, H * 0.62, W * 0.5, H * 0.38);
        break;
      }
      case "stone": {
        ctx.fillStyle = p[4];
        ctx.fillRect(0, 0, W, H);
        // Misty sky
        const mist = ctx.createLinearGradient(0, 0, 0, H * 0.5);
        mist.addColorStop(0, p[1]);
        mist.addColorStop(1, p[3]);
        ctx.fillStyle = mist;
        ctx.fillRect(0, 0, W, H * 0.5);
        // Distant ridge
        ctx.fillStyle = p[2];
        ctx.beginPath();
        ctx.moveTo(0, H * 0.5);
        ctx.lineTo(W * 0.2, H * 0.3);
        ctx.lineTo(W * 0.4, H * 0.42);
        ctx.lineTo(W * 0.55, H * 0.22);
        ctx.lineTo(W * 0.7, H * 0.36);
        ctx.lineTo(W, H * 0.28);
        ctx.lineTo(W, H * 0.5);
        ctx.fill();
        // Ground
        ctx.fillStyle = p[3];
        ctx.beginPath();
        ctx.moveTo(0, H * 0.65);
        ctx.lineTo(W, H * 0.6);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.fill();
        // Stones
        [[0.15, 0.72, 22, 14],[0.35, 0.78, 16, 10],[0.55, 0.74, 25, 16],[0.75, 0.8, 18, 11],[0.9, 0.76, 13, 8]].forEach(([rx, ry, rw, rh]) => {
          ctx.fillStyle = p[1];
          ctx.beginPath();
          ctx.ellipse(rx * W, ry * H, rw as number, rh as number, 0.1, 0, Math.PI * 2);
          ctx.fill();
        });
        break;
      }
    }

    // Month-specific tint overlay (subtle)
    const tint = `rgba(${month < 3 || month > 9 ? "200,220,255" : "255,240,200"},0.04)`;
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, W, H);
  }, [theme, month]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );
}
