"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GitBranch,
  GitCommit,
  Github,
  Globe,
  ExternalLink,
  Code2,
  Terminal,
  Sparkles,
  Users,
} from "lucide-react";
import { CONTRIBUTORS_DATA, GITHUB_REPO_URL, TOTAL_COMMITS } from "@/lib/constants";
import { SpotlightCard } from "./SpotlightCard";
import { MOTION_TRANSITION, FADE_UP_VARIANTS } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface ContributorsProps {
  onCopySnippet: (text: string, label: string) => void;
}

export const Contributors: React.FC<ContributorsProps> = ({ onCopySnippet }) => {
  const { cursorProps } = useCursor();
  const cloneCmd = `git clone ${GITHUB_REPO_URL}.git\ncd omnihost-engine && cargo build --release`;

  return (
    <section id="contributors" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[#222227] bg-[#09090b] relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-accent mb-2">
              <span className="w-1.5 h-1.5 bg-accent" />
              <span>CORE ARCHITECTS & MAINTAINERS</span>
              <span className="text-[#62626b]">// 04_CONTRIBUTORS</span>
            </div>
            <h2 className="font-mono font-black text-3xl sm:text-4xl text-[#f4f4f7] tracking-tight uppercase">
              Engineered in the Open
            </h2>
            <p className="text-[#8a8a93] font-sans text-sm sm:text-base mt-2 max-w-2xl">
              OmniHost is an open-source bare-metal engine built and maintained by a passionate group of university students and hardcore gamers dedicated to perfecting game server performance.
            </p>
            <p className="text-accent font-mono text-xs mt-3 italic tracking-wider">
              &ldquo;Built for gamers, by gamers.&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-foreground-muted">
            <div className="flex items-center gap-1.5 bg-[#141417] border border-[#222227] px-3 py-1.5 rounded-[2px]">
              <GitCommit className="w-3.5 h-3.5 text-accent" />
              <span>{TOTAL_COMMITS} COMMITS</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#141417] border border-[#222227] px-3 py-1.5 rounded-[2px]">
              <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
              <span>APACHE 2.0 / MIT</span>
            </div>
          </div>
        </div>

        {/* Structural Contributors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 font-mono">
          {CONTRIBUTORS_DATA.map((contributor) => (
            <SpotlightCard
              key={contributor.id}
              showReticles
              className="hover-pop-card border-[#222227] bg-[#141417] relative overflow-hidden"
            >
              {/* Left Edge Cyberpunk Caution Stripe */}
              <div 
                className="absolute top-0 bottom-0 bg-[repeating-linear-gradient(45deg,#bf5af2,#bf5af2_4px,#000_4px,#000_8px)] opacity-60" 
                style={{ width: "4px", left: "4px" }}
              />

              <div className="py-6 pr-6 pl-8 flex flex-col justify-between h-full relative z-10">
                <div>
                  {/* ID Card Header Bar */}
                  <div className="flex items-center justify-between border-b border-[#222227]/60 pb-2 mb-4 font-mono text-[9px] text-foreground-muted tracking-widest">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] animate-pulse" />
                      ACCESS_ACTIVE
                    </span>
                    <span>ID: 0004-{contributor.id.slice(0, 4).toUpperCase()}</span>
                  </div>

                  {/* Header with Name, GitHub button on the left, and Avatar on the right */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    {/* Left Group: GitHub button + Name & Handle */}
                    <div className="flex items-start gap-3">
                      <a
                        href={`https://github.com/${contributor.github}`}
                        target="_blank"
                        rel="noreferrer"
                        {...cursorProps()}
                        className="hover-pop-btn p-1.5 bg-[#09090b] border border-[#222227] hover:border-accent text-foreground-muted hover:text-foreground rounded-[2px] mt-0.5 shrink-0"
                        title={`View @${contributor.github} on GitHub`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <div>
                        <h3 className="font-mono font-bold text-base text-foreground leading-tight tracking-tight">
                          {contributor.name}
                        </h3>
                        <a
                          href={`https://github.com/${contributor.github}`}
                          target="_blank"
                          rel="noreferrer"
                          {...cursorProps()}
                          className="text-xs text-accent hover:underline inline-block mt-0.5"
                        >
                          @{contributor.github}
                        </a>
                      </div>
                    </div>

                    {/* Right: Biometric Avatar */}
                    <div className="relative shrink-0 flex flex-col items-center">
                      <div className="relative">
                        <img
                          src={contributor.avatar}
                          alt={contributor.name}
                          className="w-16 h-16 rounded-[2px] border border-[#222227] object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-300 shadow-[2px_2px_0px_#bf5af2]"
                        />
                        <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border border-[#09090b] rounded-full" />
                        {/* Biometric corner accents */}
                        <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#00ff9d]" />
                        <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#00ff9d]" />
                        <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-[#00ff9d]" />
                      </div>
                      <span className="text-[8px] text-[#00ff9d] font-mono tracking-tighter mt-1 font-bold">BIO_SCAN: OK</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#222227]">
                    <span className="text-[10px] text-foreground-muted uppercase block">ROLE</span>
                    <span className="text-xs font-semibold text-[#e4e4e7] block mt-0.5">
                      {contributor.role}
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <span className="text-[10px] text-foreground-muted uppercase block">SPECIALTY</span>
                    <span className="text-xs text-[#8a8a93] font-sans block mt-0.5 leading-snug">
                      {contributor.specialty}
                    </span>
                  </div>
                </div>

                {/* Footer telemetry */}
                <div className="mt-6 pt-3 border-t border-[#222227]">
                  <div className="flex items-center justify-between text-[11px] text-foreground-muted">
                    <span className="flex items-center gap-1">
                      <GitCommit className="w-3 h-3 text-accent" />
                      {contributor.commits} commits
                    </span>
                    <span className="text-[10px] text-accent font-semibold">{contributor.nodeLocation}</span>
                  </div>
                  {/* Simulated ID Card Barcode */}
                  <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-[#222227]/40">
                    <div className="font-sans text-[8px] text-[#62626b] font-light tracking-widest uppercase">
                      ||||| | ||| |||| | ||| |
                    </div>
                    <span className="text-[8px] text-[#62626b] font-mono ml-auto">VERIFIED ACCESS</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Join the Core Engine Banner / RFC Terminal */}
        <SpotlightCard showReticles className="p-8 border-[#222227] bg-[#141417]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono text-accent font-bold uppercase block mb-1">
                ENGINE ARCHITECTS WANTED
              </span>
              <h3 className="font-mono font-black text-2xl text-foreground uppercase tracking-tight">
                Contribute to the Daemon Subsystems
              </h3>
              <p className="text-[#8a8a93] font-sans text-sm mt-2 leading-relaxed">
                Whether you specialize in eBPF socket filtering, memory compaction algorithms, or reverse-engineering dedicated game protocols, we welcome PRs and RFC proposals.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs">
                <a
                  href={`${GITHUB_REPO_URL}/blob/main/CONTRIBUTING.md`}
                  target="_blank"
                  rel="noreferrer"
                  {...cursorProps()}
                  className="hover-pop-btn bg-accent text-[#09090b] font-bold px-4 py-2 rounded-[2px] flex items-center gap-2 shadow-[2px_2px_0px_#f4f4f7]"
                >
                  <Code2 className="w-4 h-4" />
                  READ CONTRIBUTING.MD
                </a>
                <a
                  href={`${GITHUB_REPO_URL}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`}
                  target="_blank"
                  rel="noreferrer"
                  {...cursorProps()}
                  className="hover-pop-btn bg-[#09090b] text-foreground border border-[#222227] hover:border-accent px-4 py-2 rounded-[2px] flex items-center gap-2"
                >
                  <GitBranch className="w-4 h-4 text-accent" />
                  GOOD FIRST ISSUES
                </a>
              </div>
            </div>

            {/* Quick Build Terminal Snippet */}
            <div className="lg:col-span-5 bg-[#09090b] p-4 rounded-[2px] border border-[#222227] font-mono text-xs">
              <div className="flex items-center justify-between text-foreground-muted mb-2 text-[10px]">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-accent" /> LOCAL BUILD WORKFLOW
                </span>
                <button
                  onClick={() => onCopySnippet(cloneCmd, "Git Clone Command")}
                  className="text-accent hover:underline"
                >
                  COPY
                </button>
              </div>
              <pre className="text-[11px] text-[#e4e4e7] leading-relaxed select-all overflow-x-auto">
                <code>{cloneCmd}</code>
              </pre>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
