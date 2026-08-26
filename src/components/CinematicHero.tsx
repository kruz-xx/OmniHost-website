"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Download,
  Copy,
  Check,
  ChevronRight,
  Terminal,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Activity,
  Zap,
  Server,
  Play,
  RotateCcw,
} from "lucide-react";
import { GITHUB_REPO_URL, CURRENT_VERSION } from "@/lib/constants";
import { InteractiveConsole } from "./InteractiveConsole";
import { useCursor } from "@/context/CursorContext";

interface CinematicHeroProps {
  onTriggerDownload?: (osName: string) => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({
  onTriggerDownload,
}) => {
  const { cursorProps } = useCursor();
  const [copied, setCopied] = useState(false);
  const [introStep, setIntroStep] = useState<number>(0);
  const [typedTitle, setTypedTitle] = useState<string>("");
  const fullTitle = "ORCHESTRATE GAME SERVERS AT BARE-METAL SPEED";

  // Step timeline controller (Runs once on mount, then permanently locks)
  useEffect(() => {
    // Step 1: Background & initial HUD fade in (immediate)
    setIntroStep(1);

    // Step 2: Typing animation starts at 400ms
    const step2Timer = setTimeout(() => {
      setIntroStep(2);
      let charIndex = 0;
      const typeInterval = setInterval(() => {
        if (charIndex <= fullTitle.length) {
          setTypedTitle(fullTitle.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeInterval);
        }
      }, 25);
    }, 400);

    // Step 3: Terminal UI window slides in from the right at 1700ms
    const step3Timer = setTimeout(() => {
      setIntroStep(3);
    }, 1700);

    // Step 4: Stats cards and CTA buttons physically drop in at 2400ms
    const step4Timer = setTimeout(() => {
      setIntroStep(4);
    }, 2400);

    // Step 5: Intro finishes permanently at 3200ms
    const step5Timer = setTimeout(() => {
      setIntroStep(5);
      setTypedTitle(fullTitle); // Ensure 100% complete string
    }, 3200);

    return () => {
      clearTimeout(step2Timer);
      clearTimeout(step3Timer);
      clearTimeout(step4Timer);
      clearTimeout(step5Timer);
    };
  }, []);

  const handleCopyCmd = () => {
    navigator.clipboard.writeText("curl -fsSL https://omnihost.sh/install.sh | bash");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownload = () => {
    if (onTriggerDownload) {
      onTriggerDownload("Windows");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b border-[#22222a] bg-[#060608] px-4 sm:px-6 lg:px-8 py-16">
      {/* Step 1: Subtle Cyberpunk Tech Grid Background */}
      <div
        className="absolute inset-0 tech-grid-bg pointer-events-none transition-opacity duration-700 z-0"
        style={{
          opacity: introStep >= 1 ? 0.35 : 0,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Cyberpunk Radial Glow Accents */}
      <div
        className="absolute -top-40 -left-40 w-96 h-96 bg-[#bf5af2]/10 rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"
        style={{ opacity: introStep >= 1 ? 1 : 0 }}
      />
      <div
        className="absolute top-1/2 -right-40 w-96 h-96 bg-[#00ff9d]/10 rounded-full blur-[140px] pointer-events-none transition-opacity duration-1000"
        style={{ opacity: introStep >= 1 ? 1 : 0 }}
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Hero Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Step 1: Live Status Badge */}
          <div
            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[2px] bg-[#111115] border border-[#22222a] text-xs font-mono text-[#f4f4f7] mb-6 shadow-[2px_2px_0px_#bf5af2] transition-all duration-500"
            style={{
              opacity: introStep >= 1 ? 1 : 0,
              transform: introStep >= 1 ? "translateY(0)" : "translateY(-10px)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] animate-pulse" />
            <span className="text-[#00ff9d] font-bold">KERNEL v2.4.8 ACTIVE</span>
            <span className="text-[#62626b]">//</span>
            <span className="text-foreground-muted">eBPF MESH DAEMON</span>
          </div>

          {/* Step 2: Rapid Typing H1 Headline */}
          <h1 className="font-mono font-black text-3xl sm:text-5xl lg:text-6xl text-[#f4f4f7] tracking-tight leading-[1.08] mb-6 uppercase min-h-[3.2em] sm:min-h-[2.2em]">
            <span>{typedTitle}</span>
            {introStep < 5 && (
              <span className="inline-block w-3 h-8 sm:h-12 bg-[#00ff9d] ml-1 animate-pulse align-middle" />
            )}
          </h1>

          {/* Subtext Description */}
          <p
            className="text-[#8a8a93] text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed mb-8 font-sans transition-all duration-500"
            style={{
              opacity: introStep >= 2 ? 1 : 0,
              transform: introStep >= 2 ? "translateY(0)" : "translateY(10px)",
            }}
          >
            Autonomous game server hosting infrastructure with sub-5ms eBPF mesh tunneling, dynamic Cgroups memory governors, atomic ZFS state rollbacks, and instant deployment for Minecraft, Palworld, DayZ, and Satisfactory.
          </p>

          {/* Step 4: Dropping Buttons from Above */}
          <div
            className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8 transition-all duration-700"
            style={{
              opacity: introStep >= 4 ? 1 : 0,
              transform: introStep >= 4 ? "translateY(0)" : "translateY(-40px)",
            }}
          >
            <Link
              href="/downloads"
              onClick={handleDownload}
              {...cursorProps()}
              className="hover-pop-btn bg-[#bf5af2] hover:bg-[#cf74f7] text-[#060608] font-mono font-black text-sm px-6 py-3.5 rounded-[2px] flex items-center justify-center gap-2.5 shadow-[3px_3px_0px_#f4f4f7]"
              id="hero-primary-download"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>INSTALL DAEMON v{CURRENT_VERSION}</span>
            </Link>

            <Link
              href="/showcase"
              {...cursorProps()}
              className="hover-pop-btn bg-[#111115] hover:bg-[#17171d] text-foreground font-mono text-sm px-5 py-3.5 rounded-[2px] border border-[#22222a] hover:border-[#00ff9d] flex items-center justify-center gap-2"
            >
              <Play className="w-3.5 h-3.5 text-[#00ff9d]" />
              <span>EXPLORE ENGINES</span>
            </Link>

            <Link
              href="/architecture"
              {...cursorProps()}
              className="hover-pop-btn bg-[#111115] hover:bg-[#17171d] text-foreground-muted hover:text-foreground font-mono text-sm px-4 py-3.5 rounded-[2px] border border-[#22222a] flex items-center justify-center gap-1.5"
            >
              <span>SPECS</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#bf5af2]" />
            </Link>
          </div>

          {/* CLI One-Liner Quick Installer */}
          <div
            className="w-full max-w-xl bg-[#0d0d12] border border-[#22222a] rounded-[2px] p-2.5 flex items-center justify-between font-mono text-xs text-foreground-muted mb-8 transition-all duration-500"
            style={{
              opacity: introStep >= 4 ? 1 : 0,
            }}
          >
            <div className="flex items-center gap-2 truncate">
              <span className="text-[#00ff9d] font-bold">$</span>
              <span className="text-[#f4f4f7] truncate">
                curl -fsSL https://omnihost.sh/install.sh | bash
              </span>
            </div>
            <button
              onClick={handleCopyCmd}
              {...cursorProps()}
              className="hover-pop-btn ml-2 px-2 py-1 bg-[#17171d] border border-[#22222a] hover:border-[#00ff9d] text-foreground rounded-[2px] flex items-center gap-1 text-[11px] shrink-0"
              title="Copy install command"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#00ff9d]" />
                  <span className="text-[#00ff9d] font-bold">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-[#bf5af2]" />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>

          {/* Step 4: Dropping Telemetry Stats Grid */}
          <div
            className="grid grid-cols-3 gap-3 w-full max-w-xl font-mono transition-all duration-700"
            style={{
              opacity: introStep >= 4 ? 1 : 0,
              transform: introStep >= 4 ? "translateY(0)" : "translateY(-30px)",
            }}
          >
            <div className="p-3 bg-[#111115] border border-[#22222a] rounded-[2px] shadow-[2px_2px_0px_#bf5af2]/30">
              <div className="text-[10px] text-foreground-muted uppercase">TUNNEL LATENCY</div>
              <div className="text-base sm:text-lg font-black text-[#00ff9d]">&lt; 3.2 ms</div>
              <div className="text-[9px] text-[#62626b]">eBPF FAST-PATH</div>
            </div>
            <div className="p-3 bg-[#111115] border border-[#22222a] rounded-[2px] shadow-[2px_2px_0px_#00ff9d]/30">
              <div className="text-[10px] text-foreground-muted uppercase">RAM OVERHEAD</div>
              <div className="text-base sm:text-lg font-black text-[#bf5af2]">18 MB</div>
              <div className="text-[9px] text-[#62626b]">RUST EMBEDDED</div>
            </div>
            <div className="p-3 bg-[#111115] border border-[#22222a] rounded-[2px] shadow-[2px_2px_0px_#38bdf8]/30">
              <div className="text-[10px] text-foreground-muted uppercase">ZFS SNAPSHOT</div>
              <div className="text-base sm:text-lg font-black text-[#38bdf8]">0.08 s</div>
              <div className="text-[9px] text-[#62626b]">ATOMIC RECOVERY</div>
            </div>
          </div>
        </div>

        {/* Right Column: Step 3 - Sliding Terminal Cockpit Window */}
        <div
          className="lg:col-span-5 w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: introStep >= 3 ? 1 : 0,
            transform: introStep >= 3 ? "translateX(0)" : "translateX(80px)",
          }}
        >
          <div className="relative">
            {/* Ambient terminal backing glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#bf5af2]/30 to-[#00ff9d]/30 rounded-[4px] blur-sm -z-10" />
            <InteractiveConsole />
          </div>
        </div>
      </div>
    </section>
  );
};
