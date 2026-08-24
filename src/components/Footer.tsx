"use client";

import React from "react";
import Link from "next/link";
import { Server, Github, ExternalLink, ShieldCheck, Heart, Radio } from "lucide-react";
import { GITHUB_REPO_URL, CURRENT_VERSION } from "@/lib/constants";
import { useCursor } from "@/context/CursorContext";

interface FooterProps {
  onCopyGithub?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onCopyGithub }) => {
  const { cursorProps } = useCursor();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (onCopyGithub) {
      onCopyGithub();
    } else {
      navigator.clipboard.writeText(GITHUB_REPO_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer className="bg-[#060608] border-t border-[#22222a] font-mono text-xs text-foreground-muted select-none">
      {/* System Telemetry Marquee Banner */}
      <div className="border-b border-[#22222a] py-2 px-4 bg-[#09090d] overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px] tracking-wider">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#00ff9d] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] animate-pulse" />
              ALL DAEMON NODES OPERATIONAL
            </span>
            <span className="text-[#22222a]">|</span>
            <span className="hidden sm:inline">GLOBAL MEAN PACKET LOSS: 0.002%</span>
            <span className="text-[#22222a] hidden md:inline">|</span>
            <span className="hidden md:inline text-[#bf5af2]">ZERO-CONFIG MESH ACTIVE</span>
          </div>
          <div className="text-[10px] text-[#62626b]">
            BUILD_ID: 2026.08.24-RUST-eBPF-v2
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#111115] border border-[#22222a] flex items-center justify-center rounded-[2px] shadow-[2px_2px_0px_#bf5af2]">
                <Server className="w-4 h-4 text-[#bf5af2]" />
              </div>
              <span className="font-black text-base tracking-widest text-[#f4f4f7]">
                OMNI<span className="text-[#bf5af2]">HOST</span>
              </span>
            </div>
            <p className="text-xs text-[#8a8a93] font-sans max-w-sm leading-relaxed">
              Autonomous multi-game server orchestration engine built with Rust, eBPF, and Cgroups v2. High-throughput packet forwarding with zero port forwarding.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                {...cursorProps()}
                className="hover-pop-btn px-3 py-1.5 bg-[#111115] border border-[#22222a] hover:border-[#bf5af2] text-foreground rounded-[2px] flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5 text-[#bf5af2]" />
                <span>GITHUB REPO</span>
              </a>
              <button
                onClick={handleCopy}
                {...cursorProps()}
                className="hover-pop-btn px-3 py-1.5 bg-[#111115] border border-[#22222a] hover:border-[#00ff9d] text-foreground-muted hover:text-foreground rounded-[2px]"
              >
                {copied ? "COPIED" : "COPY URL"}
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-2">
            <div className="text-[11px] font-bold text-foreground uppercase tracking-wider mb-3">
              PLATFORM
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/showcase" {...cursorProps()} className="hover:text-[#00ff9d] transition-colors">
                  Engine Showcase
                </Link>
              </li>
              <li>
                <Link href="/features" {...cursorProps()} className="hover:text-[#00ff9d] transition-colors">
                  Core Architecture
                </Link>
              </li>
              <li>
                <Link href="/architecture" {...cursorProps()} className="hover:text-[#00ff9d] transition-colors">
                  Topology & Flow
                </Link>
              </li>
              <li>
                <Link href="/downloads" {...cursorProps()} className="hover:text-[#00ff9d] transition-colors">
                  Download Binaries
                </Link>
              </li>
            </ul>
          </div>

          {/* Community & Docs */}
          <div className="md:col-span-2 space-y-2">
            <div className="text-[11px] font-bold text-foreground uppercase tracking-wider mb-3">
              COMMUNITY
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/contributors" {...cursorProps()} className="hover:text-[#00ff9d] transition-colors">
                  Core Maintainers
                </Link>
              </li>
              <li>
                <a
                  href={`${GITHUB_REPO_URL}/blob/main/CONTRIBUTING.md`}
                  target="_blank"
                  rel="noreferrer"
                  {...cursorProps()}
                  className="hover:text-[#00ff9d] transition-colors"
                >
                  Contributing RFC
                </a>
              </li>
              <li>
                <Link href="/faq" {...cursorProps()} className="hover:text-[#00ff9d] transition-colors">
                  Knowledge Base
                </Link>
              </li>
              <li>
                <a
                  href={`${GITHUB_REPO_URL}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  {...cursorProps()}
                  className="hover:text-[#00ff9d] transition-colors"
                >
                  Issue Tracker
                </a>
              </li>
            </ul>
          </div>

          {/* Specifications */}
          <div className="md:col-span-3 space-y-3 bg-[#101013] p-4 rounded-[4px] border border-[#222227]">
            <div className="text-[11px] font-bold text-accent uppercase tracking-wider flex items-center justify-between">
              <span>SYSTEM SPECIFICATION</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            </div>
            <div className="space-y-1.5 text-[11px] text-[#8a8a93]">
              <div className="flex justify-between">
                <span>LICENSE:</span>
                <span className="text-foreground">Apache 2.0 / MIT Dual</span>
              </div>
              <div className="flex justify-between">
                <span>VERSION:</span>
                <span className="text-accent font-semibold">{CURRENT_VERSION}</span>
              </div>
              <div className="flex justify-between">
                <span>RUNTIME:</span>
                <span className="text-foreground">Rust 1.84 + Linux eBPF</span>
              </div>
              <div className="flex justify-between">
                <span>MESH TUNNEL:</span>
                <span className="text-emerald-400">WireGuard P2P</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-[#222227] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#62626b]">
          <div>
            © {new Date().getFullYear()} OmniHost Systems. Built with precision for bare-metal game infrastructure.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-foreground transition-colors cursor-pointer">PRIVACY & TELEMETRY</span>
            <span>•</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">SECURITY DISCLOSURE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
