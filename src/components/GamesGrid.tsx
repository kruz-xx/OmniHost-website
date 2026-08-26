"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Server,
  Cpu,
  Layers,
  Activity,
  Terminal,
  ExternalLink,
  ShieldCheck,
  Zap,
  Play,
  Settings,
} from "lucide-react";
import { GAMES_DATA } from "@/lib/constants";
import { GameItem } from "@/types";
import { SpotlightCard } from "./SpotlightCard";
import { DynamicGameVisual } from "./DynamicGameVisual";
import { GameDeployModal } from "./GameDeployModal";
import { MOTION_TRANSITION, FADE_UP_VARIANTS } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface GamesGridProps {
  onCopySnippet: (text: string, label: string) => void;
}

export const GamesGrid: React.FC<GamesGridProps> = ({ onCopySnippet }) => {
  const { setCursorVariant, cursorProps } = useCursor();
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [hoveredGameId, setHoveredGameId] = useState<string | null>(null);
  const [activeDeployGame, setActiveDeployGame] = useState<GameItem | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = ["ALL", "SANDBOX", "SURVIVAL", "AUTOMATION", "SHOOTER"];

  const filteredGames = GAMES_DATA.filter((game) => {
    if (selectedCategory === "ALL") return true;
    return game.category.toUpperCase() === selectedCategory;
  });

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 380;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    let targetScroll = el.scrollLeft;
    let isAnimating = false;
    let animationFrameId: number;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const updateScroll = () => {
      // Calculate next scroll position with a smoothing factor
      const nextScroll = lerp(el.scrollLeft, targetScroll, 0.08); // 0.08 gives a buttery smooth glide
      
      // Snap to target if very close to stop the loop
      if (Math.abs(targetScroll - el.scrollLeft) < 0.5) {
        el.scrollLeft = targetScroll;
        isAnimating = false;
        return;
      }

      el.scrollLeft = nextScroll;
      animationFrameId = requestAnimationFrame(updateScroll);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      // Update target based on wheel delta (3.5x multiplier)
      const maxScroll = el.scrollWidth - el.clientWidth;
      targetScroll = Math.max(0, Math.min(targetScroll + e.deltaY * 3.5, maxScroll));

      if (!isAnimating) {
        isAnimating = true;
        animationFrameId = requestAnimationFrame(updateScroll);
      }
    };

    // Keep target in sync if user manually scrolls using touch/scrollbar
    const onScroll = () => {
      if (!isAnimating) {
        targetScroll = el.scrollLeft;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });
    
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="showcase" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[#222227] bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-accent mb-2">
              <span className="w-1.5 h-1.5 bg-accent" />
              <span>DAEMON PRE-SETS & TEMPLATES</span>
              <span className="text-[#62626b]">// 01_SUPPORTED_ENGINES</span>
            </div>
            <h2 className="font-mono font-black text-3xl sm:text-4xl text-[#f4f4f7] tracking-tight uppercase">
              Engineered for Extreme Loads
            </h2>
            <p className="text-[#8a8a93] font-sans text-sm sm:text-base mt-2 max-w-2xl">
              Zero-overhead process wrappers, eBPF packet filters, and automated garbage collection governors fine-tuned for the most demanding game engines.
            </p>
          </div>

          {/* Steam-Style Category Filter & Scroll Arrows */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <div className="flex bg-[#141417] border border-[#222227] p-1 rounded-[2px] font-mono text-xs overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  {...cursorProps()}
                  className={`px-3 py-1 rounded-[2px] transition-colors ${
                    selectedCategory === cat
                      ? "bg-accent text-[#09090b] font-bold"
                      : "text-foreground-muted hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Scroll Navigation Buttons */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                onClick={() => handleScroll("left")}
                {...cursorProps()}
                className="hover-pop-btn p-2 bg-[#141417] border border-[#222227] hover:border-accent text-foreground rounded-[2px]"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleScroll("right")}
                {...cursorProps()}
                className="hover-pop-btn p-2 bg-[#141417] border border-[#222227] hover:border-accent text-foreground rounded-[2px]"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Steam-Inspired Game Cards Container (Native vertical scroll preserved) */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-none horizontal-no-scrollbar"
        >
          {filteredGames.map((game) => {
            const isHovered = hoveredGameId === game.id;

            return (
              <div
                key={game.id}
                className="min-w-[320px] sm:min-w-[380px] max-w-[400px] shrink-0"
                onMouseEnter={() => {
                  setHoveredGameId(game.id);
                  setCursorVariant("highlight");
                }}
                onMouseLeave={() => {
                  setHoveredGameId(null);
                  setCursorVariant("default");
                }}
              >
                <SpotlightCard
                  showReticles
                  className="hover-pop-card h-full flex flex-col justify-between border-[#222227] bg-[#141417] group"
                >
                  {/* Top Game Preview Area: Static Cover vs Dynamic Visual crossfade */}
                  <div className="relative h-52 w-full overflow-hidden border-b border-[#222227] bg-[#0d0d10]">
                    {/* Dynamic Simulated Gameplay Canvas (Revealed on hover) */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0"
                      style={{ opacity: isHovered ? 1 : 0 }}
                    >
                      <DynamicGameVisual
                        type={game.previewCanvasType}
                        isHovered={isHovered}
                        accentColor={game.bannerAccent}
                      />
                    </div>

                    {/* Static Steam-Style Cover Placeholder Graphic */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 flex flex-col justify-between p-4 bg-gradient-to-t from-[#141417] via-[#141417]/40 to-transparent"
                      style={{ opacity: isHovered ? 0 : 1 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-[#09090b]/90 border border-[#222227] text-foreground rounded-[2px] tracking-wider uppercase">
                          {game.category}
                        </span>
                        <span
                          className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-[2px]"
                          style={{
                            backgroundColor: `${game.bannerAccent}20`,
                            color: game.bannerAccent,
                            borderColor: `${game.bannerAccent}40`,
                            borderWidth: "1px",
                          }}
                        >
                          {game.status}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-mono font-black text-2xl text-foreground tracking-tight">
                          {game.name}
                        </h3>
                        <p className="font-mono text-xs text-foreground-muted line-clamp-1 mt-0.5">
                          {game.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Hover Visual State Ticker */}
                    <div
                      className="absolute top-2.5 right-2.5 z-20 transition-opacity duration-300 font-mono text-[10px] px-2 py-0.5 bg-accent text-[#09090b] font-bold rounded-[2px] shadow-[2px_2px_0px_#09090b]"
                      style={{ opacity: isHovered ? 1 : 0 }}
                    >
                      LIVE TELEMETRY
                    </div>
                  </div>

                  {/* Card Body: Technical Telemetry & Specifications */}
                  <div className="p-5 flex-1 flex flex-col justify-between font-mono">
                    <p className="text-xs text-[#8a8a93] font-sans leading-relaxed mb-4">
                      {game.description}
                    </p>

                    {/* Hardware & Networking Metric Grid */}
                    <div className="grid grid-cols-2 gap-2 bg-[#09090b] p-3 rounded-[2px] border border-[#222227] text-xs mb-4">
                      <div>
                        <span className="text-[10px] text-foreground-muted block">DEFAULT PORT</span>
                        <span className="text-foreground font-bold">:{game.defaultPort}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-foreground-muted block">RECOMMENDED RAM</span>
                        <span className="text-accent font-bold">{game.recommendedRamGb} GB</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-foreground-muted block">TARGET TICK RATE</span>
                        <span className="text-emerald-400 font-bold">{game.tickRate}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-foreground-muted block">CONTAINER ISOLATION</span>
                        <span className="text-foreground font-bold truncate block">
                          {game.containerEngine}
                        </span>
                      </div>
                    </div>

                    {/* Mod Loader Badges */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {game.modLoaders.slice(0, 3).map((loader) => (
                          <span
                            key={loader}
                            className="text-[10px] bg-[#1a1a20] border border-[#222227] text-[#8a8a93] px-1.5 py-0.5 rounded-[2px]"
                          >
                            {loader}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-[#222227] flex items-center justify-between gap-2">
                      <button
                        onClick={() => setActiveDeployGame(game)}
                        className="hover-pop-btn w-full bg-accent hover:bg-accent-hover text-[#09090b] font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_#f4f4f7]"
                      >
                        <Terminal className="w-3.5 h-3.5" />
                        <span>DEPLOY CONFIG</span>
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Deploy Config Modal */}
        <AnimatePresence>
          {activeDeployGame && (
            <GameDeployModal
              game={activeDeployGame}
              onClose={() => setActiveDeployGame(null)}
              onCopySnippet={onCopySnippet}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
