"use client";

import React, { useEffect, useRef } from "react";

interface DynamicGameVisualProps {
  type: "minecraft" | "palworld" | "dayz" | "satisfactory" | "valheim" | "rust";
  isHovered: boolean;
  accentColor: string;
}

const GAME_CLIPS: Record<string, string> = {
  minecraft: "https://assets.mixkit.co/videos/preview/mixkit-gameplay-of-a-3d-game-41421-large.mp4",
  palworld: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  dayz: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  satisfactory: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
};

export const DynamicGameVisual: React.FC<DynamicGameVisualProps> = ({
  type,
  isHovered,
  accentColor,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSrc = GAME_CLIPS[type];

  useEffect(() => {
    if (!videoRef.current) return;
    if (isHovered) {
      videoRef.current.play().catch(() => {
        // Silently catch autoplay policies preventing play without user interaction
      });
    } else {
      videoRef.current.pause();
    }
  }, [isHovered]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#09090b]">
      {videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          loop
          muted
          playsInline
          className="w-full h-full object-cover contrast-125 saturate-50"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center font-mono text-[10px] text-[#62626b] border border-[#222227]/50">
          <span className="animate-pulse">NO FEED DETECTED</span>
        </div>
      )}
      {/* Scanline CRT overlay effect */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_4px] opacity-40" />
      {/* Tint Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-30" 
        style={{ backgroundColor: accentColor }} 
      />
    </div>
  );
};
