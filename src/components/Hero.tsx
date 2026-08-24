"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Copy,
  Check,
  ChevronDown,
  Terminal,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Monitor,
  Zap,
} from "lucide-react";
import { GITHUB_REPO_URL, CURRENT_VERSION } from "@/lib/constants";
import { InteractiveConsole } from "./InteractiveConsole";
import { MOTION_TRANSITION, FADE_UP_VARIANTS } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface HeroProps {
  onCopyGithub: () => void;
  hasCopiedGithub: boolean;
  onTriggerDownload: (osName: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onCopyGithub,
  hasCopiedGithub,
  onTriggerDownload,
}) => {
  const { cursorProps } = useCursor();
  const [detectedOs, setDetectedOs] = useState<"Windows" | "Linux" | "macOS">("Windows");
  const [showOsDropdown, setShowOsDropdown] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userAgent = window.navigator.userAgent.toLowerCase();
      if (userAgent.includes("win")) {
        setDetectedOs("Windows");
      } else if (userAgent.includes("mac")) {
        setDetectedOs("macOS");
      } else if (userAgent.includes("linux")) {
        setDetectedOs("Linux");
      }
    }
  }, []);

  const osFiles = {
    Windows: { label: "Windows x64 (.exe)", badge: "WIN64", command: "winget install OmniHost.Engine" },
    Linux: { label: "Linux amd64 (.AppImage)", badge: "LINUX", command: "curl -fsSL https://omnihost.sh/install | sh" },
    macOS: { label: "macOS Universal (.dmg)", badge: "MACOS", command: "brew install omnihost/tap/omnihost" },
  };

  return (
    <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#222227] tech-grid-bg overflow-hidden">
      {/* Background Radial Ambient Glow (Overclocked Ultraviolet) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-accent/10 blur-[130px] pointer-events-none rounded-full" />

      {/* Industrial Grid Coordinate Watermarks */}
      <div className="max-w-7xl mx-auto mb-6 flex items-center justify-between font-mono text-[11px] text-[#62626b] select-none">
        <div className="flex items-center gap-2">
          <span className="text-accent font-bold">┌SYS_LOC:</span>
          <span>LAT: 40.7128 // LON: -74.0060</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>KERNEL: eBPF-FASTPATH</span>
          <span className="text-[#222227]">|</span>
          <span className="text-foreground-muted">NODE_SPEC: BARE-METAL HOSTING</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Typography & CTA Actions */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={FADE_UP_VARIANTS}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Mechanical Telemetry Tag */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#141417] border border-[#222227] rounded-[2px] text-xs font-mono text-foreground-muted mb-6 shadow-[2px_2px_0px_#bf5af2]">
              <span className="w-2 h-2 bg-accent rounded-[1px] animate-pulse" />
              <span className="text-accent font-bold">OMNIHOST ENGINE</span>
              <span className="text-[#62626b]">//</span>
              <span className="text-foreground">NEXT-GEN GAME SERVER DAEMON</span>
            </div>

            {/* Cinematic High-Impact Headline */}
            <h1 className="font-mono font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#f4f4f7] leading-[1.08] mb-6 uppercase">
              Orchestrate Game Servers At{" "}
              <span className="text-accent underline decoration-accent/40 decoration-2 underline-offset-8">
                Bare-Metal
              </span>{" "}
              Speed
            </h1>

            {/* Technical Subtext Value Proposition */}
            <p className="text-[#8a8a93] text-base sm:text-lg max-w-2xl leading-relaxed mb-8 font-sans">
              Autonomous daemon architecture for multi-game server hosting. Sub-5ms packet forwarding via eBPF mesh tunnels, dynamic memory leakage governors, and atomic ZFS state rollbacks. Zero port-forwarding required.
            </p>

            {/* Call to Action Row */}
            <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              {/* Primary Download Button with OS Selector */}
              <div className="relative flex-1 sm:flex-initial">
                <div className="inline-flex w-full sm:w-auto">
                  <button
                    onClick={() => onTriggerDownload(detectedOs)}
                    {...cursorProps()}
                    className="hover-pop-btn w-full sm:w-auto bg-accent hover:bg-accent-hover text-[#09090b] font-mono font-extrabold text-sm px-6 py-3.5 rounded-l-[2px] flex items-center justify-center gap-2.5 shadow-[3px_3px_0px_#f4f4f7]"
                    id="hero-primary-download"
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>DOWNLOAD FOR {detectedOs.toUpperCase()}</span>
                  </button>
                  <button
                    onClick={() => setShowOsDropdown(!showOsDropdown)}
                    {...cursorProps()}
                    className="hover-pop-btn bg-accent-dark hover:bg-accent text-[#09090b] px-2.5 py-3.5 rounded-r-[2px] border-l border-accent-hover flex items-center justify-center shadow-[3px_3px_0px_#f4f4f7]"
                    aria-label="Select Operating System"
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>

                {/* OS Dropdown */}
                {showOsDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-[#141417] border border-[#222227] rounded-[2px] shadow-[4px_4px_0px_#bf5af2] z-50 p-1.5 font-mono text-xs">
                    <div className="text-[10px] text-foreground-muted px-2 py-1 font-semibold border-b border-[#222227] mb-1">
                      TARGET ARCHITECTURE
                    </div>
                    {(["Windows", "Linux", "macOS"] as const).map((osKey) => (
                      <button
                        key={osKey}
                        onClick={() => {
                          setDetectedOs(osKey);
                          setShowOsDropdown(false);
                          onTriggerDownload(osKey);
                        }}
                        {...cursorProps()}
                        className={`w-full text-left px-2.5 py-2 rounded-[2px] flex items-center justify-between transition-colors ${
                          detectedOs === osKey
                            ? "bg-accent/20 text-accent font-bold"
                            : "text-foreground-muted hover:text-foreground hover:bg-[#1f1f26]"
                        }`}
                      >
                        <span>{osFiles[osKey].label}</span>
                        <span className="text-[9px] px-1 py-0.2 bg-[#09090b] border border-[#222227] text-foreground-muted rounded-[1px]">
                          {osFiles[osKey].badge}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Secondary Copy GitHub Link Button */}
              <button
                onClick={onCopyGithub}
                {...cursorProps()}
                className="hover-pop-btn bg-[#141417] hover:bg-[#1a1a1f] text-foreground font-mono text-sm px-5 py-3.5 rounded-[2px] border border-[#222227] hover:border-accent/80 flex items-center justify-center gap-2.5"
                id="hero-copy-github"
              >
                {hasCopiedGithub ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">REPO URL COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-accent" />
                    <span>COPY GITHUB REPO</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick CLI One-Liner Snippet */}
            <div className="w-full max-w-xl bg-[#0d0d10] border border-[#222227] rounded-[2px] p-2.5 flex items-center justify-between font-mono text-xs text-foreground-muted">
              <div className="flex items-center gap-2 truncate">
                <span className="text-accent font-bold">$</span>
                <span className="text-foreground truncate select-all">
                  {detectedOs === "Windows"
                    ? "winget install OmniHost.Engine"
                    : detectedOs === "macOS"
                    ? "brew install omnihost/tap/omnihost"
                    : "curl -fsSL https://omnihost.sh/install | sh"}
                </span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 bg-[#141417] border border-[#222227] text-accent rounded-[2px] shrink-0">
                ONE-CLICK CLI
              </span>
            </div>

            {/* Micro-telemetry feature badges */}
            <div className="mt-8 grid grid-cols-3 gap-3 w-full max-w-xl text-xs font-mono">
              <div className="border border-[#222227] bg-[#141417]/60 p-2.5 rounded-[2px]">
                <div className="text-accent font-bold text-sm mb-0.5">&lt; 5ms</div>
                <div className="text-[11px] text-foreground-muted">Mesh Tunnel Relay</div>
              </div>
              <div className="border border-[#222227] bg-[#141417]/60 p-2.5 rounded-[2px]">
                <div className="text-cyan-400 font-bold text-sm mb-0.5">0.05% CPU</div>
                <div className="text-[11px] text-foreground-muted">Idle Daemon Footprint</div>
              </div>
              <div className="border border-[#222227] bg-[#141417]/60 p-2.5 rounded-[2px]">
                <div className="text-emerald-400 font-bold text-sm mb-0.5">100% RAW</div>
                <div className="text-[11px] text-foreground-muted">Direct Core Affinity</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Live Daemon Terminal Cockpit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={MOTION_TRANSITION}
            className="lg:col-span-5 relative"
          >
            <InteractiveConsole />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
