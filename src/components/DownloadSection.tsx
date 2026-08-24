"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Copy,
  Check,
  Terminal,
  ShieldCheck,
  ExternalLink,
  HardDrive,
  FileCode,
  Sparkles,
  Server,
  Layers,
} from "lucide-react";
import { DOWNLOAD_OPTIONS, CURRENT_VERSION } from "@/lib/constants";
import { DownloadOption } from "@/types";
import { SpotlightCard } from "./SpotlightCard";
import { MOTION_TRANSITION, POP_IN_VARIANTS, POP_IN_STAGGER_CONTAINER } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface DownloadSectionProps {
  onTriggerDownload: (osName: string) => void;
  onCopySnippet: (text: string, label: string) => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  onTriggerDownload,
  onCopySnippet,
}) => {
  const { cursorProps } = useCursor();
  const [selectedOs, setSelectedOs] = useState<"Windows" | "Linux" | "macOS" | "Docker">("Windows");
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const currentOption =
    DOWNLOAD_OPTIONS.find((opt) => opt.os === selectedOs) || DOWNLOAD_OPTIONS[0];

  const handleCopyHash = (hash: string) => {
    onCopySnippet(hash, "SHA-256 Checksum");
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <section id="downloads" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[#222227] bg-[#09090b] tech-grid-bg relative">
      <motion.div
        variants={POP_IN_STAGGER_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={POP_IN_VARIANTS} className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-accent mb-3 px-3 py-1 bg-[#141417] border border-[#222227] rounded-[2px] shadow-[2px_2px_0px_#bf5af2]">
            <span className="w-1.5 h-1.5 bg-accent" />
            <span>DISTRIBUTION MATRIX</span>
            <span className="text-[#62626b]">// {CURRENT_VERSION}</span>
          </div>
          <h2 className="font-mono font-black text-3xl sm:text-5xl text-[#f4f4f7] tracking-tight uppercase">
            Deploy OmniHost Anywhere
          </h2>
          <p className="text-[#8a8a93] font-sans text-base sm:text-lg mt-3">
            Cross-platform desktop controller and headless daemon. Download verified cryptographic release binaries or install via your system package manager.
          </p>
        </motion.div>

        {/* OS Switcher Tabs */}
        <motion.div variants={POP_IN_VARIANTS} className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 bg-[#141417] border border-[#222227] rounded-[4px] font-mono text-xs gap-1.5">
            {(["Windows", "Linux", "macOS", "Docker"] as const).map((osKey) => {
              const isSelected = selectedOs === osKey;
              return (
                <button
                  key={osKey}
                  onClick={() => setSelectedOs(osKey)}
                  {...cursorProps()}
                  className={`hover-pop-btn px-4 sm:px-6 py-2 rounded-[2px] font-bold transition-all uppercase ${
                    isSelected
                      ? "bg-accent text-[#09090b] shadow-[2px_2px_0px_#f4f4f7]"
                      : "text-foreground-muted hover:text-foreground hover:bg-[#1a1a1f]"
                  }`}
                >
                  {osKey}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Download Card */}
        <motion.div variants={POP_IN_VARIANTS} className="max-w-4xl mx-auto">
          <SpotlightCard showReticles className="p-8 sm:p-10 border-[#222227] bg-[#141417]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Left Column: Direct Download Details */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-accent font-bold mb-1">
                    <span>STABLE RELEASE</span>
                    <span className="text-[#62626b]">•</span>
                    <span className="text-emerald-400">GPG SIGNED</span>
                  </div>
                  <h3 className="font-mono font-black text-2xl sm:text-3xl text-foreground">
                    OmniHost for {selectedOs}
                  </h3>
                  <div className="font-mono text-xs text-foreground-muted mt-1 flex items-center gap-3">
                    <span>ARCH: {currentOption.arch}</span>
                    <span>SIZE: {currentOption.size}</span>
                    <span>VERSION: {CURRENT_VERSION}</span>
                  </div>
                </div>

                {/* Primary Download CTA Button */}
                <div className="pt-2">
                  <button
                    onClick={() => onTriggerDownload(selectedOs)}
                    {...cursorProps()}
                    className="hover-pop-btn w-full sm:w-auto bg-accent hover:bg-accent-hover text-[#09090b] font-mono font-extrabold text-sm px-8 py-4 rounded-[2px] flex items-center justify-center gap-3 shadow-[3px_3px_0px_#f4f4f7]"
                    id={`download-btn-${selectedOs.toLowerCase()}`}
                  >
                    <Download className="w-5 h-5 stroke-[2.5]" />
                    <span>DOWNLOAD {currentOption.filename}</span>
                  </button>
                </div>

                {/* SHA-256 Checksum Block */}
                <div className="bg-[#09090b] p-3 rounded-[2px] border border-[#222227] font-mono text-xs">
                  <div className="flex items-center justify-between text-foreground-muted mb-1 text-[10px]">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" /> SHA-256 CHECKSUM
                    </span>
                    <button
                      onClick={() => handleCopyHash(currentOption.sha256)}
                      className="text-accent hover:underline flex items-center gap-1 font-semibold"
                    >
                      {copiedHash === currentOption.sha256 ? (
                        <>
                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                          COPIED
                        </>
                      ) : (
                        <>
                          <Copy className="w-2.5 h-2.5" />
                          COPY
                        </>
                      )}
                    </button>
                  </div>
                  <div className="text-[11px] text-[#a1a1aa] font-mono break-all select-all">
                    {currentOption.sha256}
                  </div>
                </div>
              </div>

              {/* Right Column: Package Manager / CLI One-Liner */}
              <div className="md:col-span-5 bg-[#09090b] p-5 rounded-[2px] border border-[#222227] font-mono text-xs flex flex-col justify-between h-full space-y-4">
                <div>
                  <span className="text-[10px] text-accent font-bold uppercase block mb-1">
                    Terminal Package Manager
                  </span>
                  <p className="text-[#8a8a93] font-sans text-xs mb-3">
                    Fastest automated installation method with auto-updating support.
                  </p>

                  {currentOption.commandSnippet && (
                    <div className="bg-[#141417] p-3 rounded-[2px] border border-[#222227] text-[11px] text-[#e4e4e7] relative group">
                      <div className="pr-8 select-all break-all leading-relaxed">
                        <span className="text-accent font-bold">$ </span>
                        {currentOption.commandSnippet}
                      </div>
                      <button
                        onClick={() =>
                          onCopySnippet(currentOption.commandSnippet!, "CLI Command")
                        }
                        className="hover-pop-btn absolute top-2 right-2 p-1.5 bg-[#09090b] border border-[#222227] text-accent rounded-[2px]"
                        title="Copy command"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#222227] text-[11px] text-[#8a8a93] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Includes omnihostd background daemon</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Bundled eBPF kernel headers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Auto-configures WireGuard interface</span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </section>
  );
};
