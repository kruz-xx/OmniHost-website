"use client";

import React, { useState, useEffect, useCallback } from "react";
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
  Activity,
} from "lucide-react";
import { GITHUB_REPO_URL, CURRENT_VERSION } from "@/lib/constants";
import { InteractiveConsole } from "./InteractiveConsole";
import { POP_IN_VARIANTS, POP_IN_STAGGER_CONTAINER } from "@/lib/motion";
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
  const [hasCopiedCli, setHasCopiedCli] = useState(false);

  // Strict Typing Effect State
  const fullHeadline = "ORCHESTRATE GAME SERVERS AT BARE-METAL SPEED";
  const [typedLength, setTypedLength] = useState(0);
  const [isTypingDone, setIsTypingDone] = useState(false);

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

  // Realistic character typing effect on initial page load
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (typedLength < fullHeadline.length) {
      const charDelay = fullHeadline[typedLength] === " " ? 55 : 32 + Math.random() * 25;
      timeout = setTimeout(() => {
        setTypedLength((prev) => prev + 1);
      }, charDelay);
    } else {
      setIsTypingDone(true);
    }
    return () => clearTimeout(timeout);
  }, [typedLength, fullHeadline]);

  const osFiles = {
    Windows: { label: "Windows x64 (.exe)", badge: "WIN64", command: "winget install OmniHost.Engine" },
    Linux: { label: "Linux amd64 (.AppImage)", badge: "LINUX", command: "curl -fsSL https://omnihost.sh/install | sh" },
    macOS: { label: "macOS Universal (.dmg)", badge: "MACOS", command: "brew install omnihost/tap/omnihost" },
  };

  const handleCopyCliCommand = useCallback((cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setHasCopiedCli(true);
    setTimeout(() => setHasCopiedCli(false), 2400);
  }, []);

  // Render typed headline with "BARE-METAL" highlighted in purple
  const renderTypedHeadline = () => {
    const currentText = fullHeadline.slice(0, typedLength);
    const prefix = "ORCHESTRATE GAME SERVERS AT ";
    const targetWord = "BARE-METAL";
    const suffix = " SPEED";

    if (currentText.length <= prefix.length) {
      return (
        <>
          <span>{currentText}</span>
          {!isTypingDone && (
            <span className="inline-block w-1.5 h-8 sm:h-12 bg-accent ml-1 translate-y-1 animate-pulse" />
          )}
        </>
      );
    } else if (currentText.length <= prefix.length + targetWord.length) {
      const typedWordPart = currentText.slice(prefix.length);
      return (
        <>
          <span>{prefix}</span>
          <span className="text-accent underline decoration-accent/40 decoration-2 underline-offset-8">
            {typedWordPart}
          </span>
          {!isTypingDone && (
            <span className="inline-block w-1.5 h-8 sm:h-12 bg-accent ml-1 translate-y-1 animate-pulse" />
          )}
        </>
      );
    } else {
      const typedSuffixPart = currentText.slice(prefix.length + targetWord.length);
      return (
        <>
          <span>{prefix}</span>
          <span className="text-accent underline decoration-accent/40 decoration-2 underline-offset-8">
            {targetWord}
          </span>
          <span>{typedSuffixPart}</span>
          {!isTypingDone && (
            <span className="inline-block w-1.5 h-8 sm:h-12 bg-accent ml-1 translate-y-1 animate-pulse" />
          )}
        </>
      );
    }
  };

  return (
    <section className="relative pt-10 pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#222227] tech-grid-bg overflow-hidden bg-[#09090b]">
      {/* Background Radial Ambient Glow (Overclocked Ultraviolet) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-accent/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Industrial Grid Coordinate Watermarks */}
      <div className="max-w-7xl mx-auto mb-6 flex items-center justify-between font-mono text-[11px] text-[#62626b] select-none">
        <div className="flex items-center gap-2">
          <span className="text-accent font-bold">┌SYS_LOC:</span>
          <span>LAT: 40.7128 // LON: -74.0060</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="text-emerald-400 font-semibold">KERNEL: eBPF-FASTPATH</span>
          <span className="text-[#222227]">|</span>
          <span className="text-foreground-muted">NODE_SPEC: BARE-METAL HOSTING</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Content, Actions & Stat Cards */}
          <motion.div
            variants={POP_IN_STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Small Purple Pre-heading Tag */}
            <motion.div
              variants={POP_IN_VARIANTS}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#141417] border border-[#222227] rounded-[2px] text-xs font-mono text-foreground-muted mb-5 shadow-[2px_2px_0px_#bf5af2]"
            >
              <span className="w-2 h-2 bg-accent rounded-[1px] animate-pulse" />
              <span className="text-accent font-bold">OMNIHOST ENGINE</span>
              <span className="text-[#62626b]">//</span>
              <span className="text-foreground">NEXT-GEN DAEMON ARCHITECTURE</span>
            </motion.div>

            {/* Main <h1> with Typing Animation Effect */}
            <motion.h1
              variants={POP_IN_VARIANTS}
              className="font-sans font-black text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] tracking-tight text-[#f4f4f7] leading-[1.08] mb-5 uppercase min-h-[4rem] sm:min-h-[5.5rem] flex flex-wrap items-center"
            >
              {renderTypedHeadline()}
            </motion.h1>

            {/* Subdued Gray Description Paragraph */}
            <motion.p
              variants={POP_IN_VARIANTS}
              className="text-[#8a8a93] text-base sm:text-lg max-w-2xl leading-relaxed mb-8 font-sans"
            >
              Autonomous daemon architecture for multi-game server hosting. Sub-5ms packet forwarding via eBPF mesh tunnels, dynamic memory leakage governors, and atomic ZFS state rollbacks. Zero port-forwarding required.
            </motion.p>

            {/* Action Buttons: Solid Purple Download & Outlined GitHub Repo */}
            <motion.div
              variants={POP_IN_VARIANTS}
              className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6"
            >
              {/* Solid Purple "DOWNLOAD FOR WINDOWS" Button with OS selector */}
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

                {/* OS Selector Dropdown */}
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

              {/* Outlined "COPY GITHUB REPO" Button */}
              <button
                onClick={onCopyGithub}
                {...cursorProps()}
                className="hover-pop-btn bg-[#141417] hover:bg-[#1a1a1f] text-foreground font-mono text-sm px-5 py-3.5 rounded-[2px] border border-[#222227] hover:border-accent flex items-center justify-center gap-2.5 shadow-[2px_2px_0px_#222227]"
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
            </motion.div>

            {/* CLI Command Copy Box */}
            <motion.div
              variants={POP_IN_VARIANTS}
              className="w-full max-w-xl bg-[#0d0d10] border border-[#222227] hover:border-accent/60 rounded-[2px] p-2.5 flex items-center justify-between font-mono text-xs text-foreground-muted mb-8 transition-colors group cursor-pointer"
              onClick={() => handleCopyCliCommand(osFiles[detectedOs].command)}
              {...cursorProps()}
            >
              <div className="flex items-center gap-2 truncate">
                <span className="text-accent font-bold">$</span>
                <span className="text-foreground truncate select-all font-mono">
                  {osFiles[detectedOs].command}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {hasCopiedCli ? (
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                    <Check className="w-3 h-3" /> COPIED
                  </span>
                ) : (
                  <span className="text-[10px] text-[#62626b] group-hover:text-accent flex items-center gap-1 font-semibold">
                    <Copy className="w-3 h-3" /> COPY
                  </span>
                )}
                <span className="text-[9px] px-1.5 py-0.5 bg-[#141417] border border-[#222227] text-accent rounded-[2px]">
                  CLI
                </span>
              </div>
            </motion.div>

            {/* Row of Three Small Stat Cards */}
            <motion.div
              variants={POP_IN_STAGGER_CONTAINER}
              className="grid grid-cols-3 gap-3 w-full max-w-xl text-xs font-mono"
            >
              <motion.div
                variants={POP_IN_VARIANTS}
                className="border border-[#222227] bg-[#141417] hover:border-accent/60 p-3 rounded-[3px] shadow-[2px_2px_0px_#222227] transition-colors"
              >
                <div className="text-accent font-bold text-base sm:text-lg mb-0.5">&lt; 5ms</div>
                <div className="text-[11px] text-foreground-muted leading-tight">
                  Sub-5ms eBPF Latency
                </div>
              </motion.div>

              <motion.div
                variants={POP_IN_VARIANTS}
                className="border border-[#222227] bg-[#141417] hover:border-cyan-400/60 p-3 rounded-[3px] shadow-[2px_2px_0px_#222227] transition-colors"
              >
                <div className="text-cyan-400 font-bold text-base sm:text-lg mb-0.5">0.05% CPU</div>
                <div className="text-[11px] text-foreground-muted leading-tight">
                  Zero Daemon Overhead
                </div>
              </motion.div>

              <motion.div
                variants={POP_IN_VARIANTS}
                className="border border-[#222227] bg-[#141417] hover:border-emerald-400/60 p-3 rounded-[3px] shadow-[2px_2px_0px_#222227] transition-colors"
              >
                <div className="text-emerald-400 font-bold text-base sm:text-lg mb-0.5">100% RAW</div>
                <div className="text-[11px] text-foreground-muted leading-tight">
                  Bare-Metal Memory Access
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Detailed Mock Terminal UI with MacOS Window Controls */}
          <motion.div
            variants={POP_IN_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <InteractiveConsole />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
