"use client";

import React, { useEffect, useRef } from "react";

interface DynamicGameVisualProps {
  type: "minecraft" | "palworld" | "dayz" | "satisfactory" | "valheim" | "rust";
  isHovered: boolean;
  accentColor: string;
}

export const DynamicGameVisual: React.FC<DynamicGameVisualProps> = ({
  type,
  isHovered,
  accentColor,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let tick = 0;

    const width = (canvas.width = canvas.offsetWidth || 360);
    const height = (canvas.height = canvas.offsetHeight || 200);

    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      if (type === "minecraft") {
        // Procedural 3D Voxel Chunks floating with wireframe grid
        ctx.fillStyle = "#0d1b13";
        ctx.fillRect(0, 0, width, height);

        // Voxel Grid scan
        const gridSize = 24;
        const offsetX = (tick * 0.8) % gridSize;
        ctx.strokeStyle = "rgba(82, 183, 136, 0.25)";
        ctx.lineWidth = 1;

        for (let x = -gridSize; x < width + gridSize; x += gridSize) {
          ctx.beginPath();
          ctx.moveTo(x - offsetX, 0);
          ctx.lineTo(x - offsetX, height);
          ctx.stroke();
        }

        // Animated 3D isometric blocks
        for (let i = 0; i < 5; i++) {
          const bx = ((i * 70 + tick * 1.2) % (width + 60)) - 30;
          const by = height / 2 + Math.sin((tick + i * 40) * 0.05) * 25;
          const size = 20;

          // Isometric cube top
          ctx.fillStyle = "#52b788";
          ctx.beginPath();
          ctx.moveTo(bx, by - size);
          ctx.lineTo(bx + size, by - size / 2);
          ctx.lineTo(bx, by);
          ctx.lineTo(bx - size, by - size / 2);
          ctx.closePath();
          ctx.fill();

          // Cube left
          ctx.fillStyle = "#2d6a4f";
          ctx.beginPath();
          ctx.moveTo(bx - size, by - size / 2);
          ctx.lineTo(bx, by);
          ctx.lineTo(bx, by + size);
          ctx.lineTo(bx - size, by + size / 2);
          ctx.closePath();
          ctx.fill();

          // Cube right
          ctx.fillStyle = "#1b4332";
          ctx.beginPath();
          ctx.moveTo(bx + size, by - size / 2);
          ctx.lineTo(bx, by);
          ctx.lineTo(bx, by + size);
          ctx.lineTo(bx + size, by + size / 2);
          ctx.closePath();
          ctx.fill();
        }

        // Live HUD overlay
        ctx.fillStyle = "#52b788";
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`CHUNKS_GENERATED: 1,024 [TICK: 20.0 TPS]`, 12, height - 14);
      } else if (type === "palworld") {
        // Unreal Engine 5 Skeletal Wireframe + Garbage Sweep telemetry
        ctx.fillStyle = "#08131d";
        ctx.fillRect(0, 0, width, height);

        // Memory allocation radar wave
        const cx = width / 2;
        const cy = height / 2;
        const radius = (tick * 1.5) % 120;

        ctx.strokeStyle = `rgba(56, 189, 248, ${Math.max(0, 1 - radius / 120)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Crosshair reticle
        ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
        ctx.beginPath();
        ctx.moveTo(cx - 30, cy);
        ctx.lineTo(cx + 30, cy);
        ctx.moveTo(cx, cy - 30);
        ctx.lineTo(cx, cy + 30);
        ctx.stroke();

        // Hexagonal mesh nodes
        for (let a = 0; a < 6; a++) {
          const angle = (a * Math.PI) / 3 + tick * 0.02;
          const hx = cx + Math.cos(angle) * 45;
          const hy = cy + Math.sin(angle) * 45;
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(hx - 3, hy - 3, 6, 6);

          ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(hx, hy);
          ctx.stroke();
        }

        ctx.fillStyle = "#38bdf8";
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`UE5_GC_GOVERNOR: ACTIVE // PURGED 1,280MB`, 12, height - 14);
      } else if (type === "dayz") {
        // Tactical thermal radar sweep + player coords ping
        ctx.fillStyle = "#1c0d02";
        ctx.fillRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;
        const sweepAngle = (tick * 0.05) % (Math.PI * 2);

        // Radar line
        ctx.strokeStyle = "#f97316";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(sweepAngle) * 90, cy + Math.sin(sweepAngle) * 90);
        ctx.stroke();

        // Concentric range circles
        [30, 60, 90].forEach((r) => {
          ctx.strokeStyle = "rgba(249, 115, 22, 0.2)";
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Player GPS Blips
        const blips = [
          { x: cx + 35, y: cy - 25 },
          { x: cx - 40, y: cy + 30 },
          { x: cx + 15, y: cy + 50 },
        ];
        blips.forEach((blip) => {
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.arc(blip.x, blip.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = "#f97316";
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`BATTLEYE_SECURE // CHERNARUS_PLUS :2302`, 12, height - 14);
      } else if (type === "satisfactory") {
        // High-velocity automation logistics belt stream
        ctx.fillStyle = "#191504";
        ctx.fillRect(0, 0, width, height);

        // 3 parallel conveyor lines
        [50, 100, 150].forEach((lineY, idx) => {
          ctx.strokeStyle = "rgba(234, 179, 8, 0.3)";
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(0, lineY);
          ctx.lineTo(width, lineY);
          ctx.stroke();

          // Flowing items on belt
          const speed = (idx + 1) * 1.5;
          for (let i = 0; i < 8; i++) {
            const itemX = ((i * 55 + tick * speed) % (width + 40)) - 20;
            ctx.fillStyle = idx === 0 ? "#eab308" : idx === 1 ? "#f59e0b" : "#fbbf24";
            ctx.fillRect(itemX, lineY - 6, 12, 12);
          }
        });

        ctx.fillStyle = "#eab308";
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`FACTORY_DELTA_SYNC: 0.12ms // 0 LOSS`, 12, height - 14);
      } else if (type === "valheim") {
        // Runic terrain deformation matrix
        ctx.fillStyle = "#12071a";
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = "rgba(168, 85, 247, 0.3)";
        ctx.lineWidth = 1;

        // Sine wave terrain mesh
        for (let wave = 0; wave < 4; wave++) {
          ctx.beginPath();
          for (let x = 0; x < width; x += 10) {
            const y =
              height / 2 +
              Math.sin((x + tick * 2 + wave * 40) * 0.03) * (15 + wave * 5) +
              wave * 12 -
              20;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        ctx.fillStyle = "#a855f7";
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`PLAYFAB_PROXY // BEPINEX_HOOKS LOADED`, 12, height - 14);
      } else {
        // Rust Dedicated procgen entity indexing
        ctx.fillStyle = "#1c0808";
        ctx.fillRect(0, 0, width, height);

        const cols = 8;
        const rows = 5;
        const cellW = width / cols;
        const cellH = height / rows;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const active = (c + r + Math.floor(tick / 15)) % 4 === 0;
            ctx.strokeStyle = active ? "rgba(239, 68, 68, 0.6)" : "rgba(239, 68, 68, 0.15)";
            ctx.strokeRect(c * cellW + 2, r * cellH + 2, cellW - 4, cellH - 4);
          }
        }

        ctx.fillStyle = "#ef4444";
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`PROCGEN_ENTITIES: 184,290 // UMOD: ON`, 12, height - 14);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [type]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#09090b]">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Scanline CRT overlay effect */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_4px] opacity-40" />
    </div>
  );
};
