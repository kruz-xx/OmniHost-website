"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Server,
  GitBranch,
  Star,
  Copy,
  Check,
  Download,
  Menu,
  X,
  Radio,
  ExternalLink,
} from "lucide-react";
import { GITHUB_REPO_URL, CURRENT_VERSION } from "@/lib/constants";
import { MOTION_TRANSITION } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface NavbarProps {
  onCopyGithub: () => void;
  hasCopiedGithub: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onCopyGithub,
  hasCopiedGithub,
}) => {
  const { cursorProps } = useCursor();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [latency, setLatency] = useState(3.2);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Subtle live latency telemetry jitter for authentic instrument feel
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency((prev) => {
        const jitter = (Math.random() - 0.5) * 0.4;
        return Math.max(1.8, Math.min(4.8, +(prev + jitter).toFixed(1)));
      });
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { label: "SHOWCASE", href: "#showcase" },
    { label: "FEATURES", href: "#features" },
    { label: "ARCHITECTURE", href: "#architecture" },
    { label: "DOWNLOADS", href: "#downloads" },
    { label: "CONTRIBUTORS", href: "#contributors" },
    { label: "FAQ & SUPPORT", href: "#faq" },
  ];

  return (
    <>
      {/* Top Telemetry Header Bar */}
      <div className="bg-[#09090b] border-b border-[#222227] text-xs font-mono py-1 px-4 text-[#8a8a93] overflow-hidden select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4 text-[11px] tracking-wider">
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              NODES: 14/14 OPERATIONAL
            </span>
            <span className="hidden sm:inline-block text-[#222227]">|</span>
            <span className="hidden sm:inline-block text-foreground/80">
              PING: {latency}ms
            </span>
            <span className="hidden md:inline-block text-[#222227]">|</span>
            <span className="hidden md:inline-block text-accent font-semibold">
              REGION: US-EAST (DC-01)
            </span>
            <span className="hidden lg:inline-block text-[#222227]">|</span>
            <span className="hidden lg:inline-block text-emerald-400">
              eBPF FILTER: ACTIVE
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <span className="hidden sm:inline text-foreground-muted">
              KERNEL: LINUX-6.8-RT
            </span>
            <a
              href={`${GITHUB_REPO_URL}/releases`}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline flex items-center gap-1"
            >
              REL: v{CURRENT_VERSION}
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#09090b]/95 backdrop-blur-md border-b border-[#222227] shadow-xl"
            : "bg-[#09090b] border-b border-[#222227]/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <div className="w-8 h-8 bg-[#141417] border border-[#222227] group-hover:border-accent flex items-center justify-center rounded-[2px] transition-colors relative shadow-[2px_2px_0px_#bf5af2]">
              <Server className="w-4 h-4 text-accent" />
              <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-accent rounded-[1px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-black text-base tracking-widest text-[#f4f4f7] flex items-center gap-1.5">
                OMNI<span className="text-accent">HOST</span>
                <span className="text-[9px] font-normal px-1 py-0.2 bg-[#141417] border border-[#222227] text-foreground-muted rounded-[2px]">
                  ENGINE
                </span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 font-mono text-xs tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-foreground-muted hover:text-foreground hover:bg-[#141417] border border-transparent hover:border-[#222227] rounded-[2px] transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Copy GitHub repo */}
            <button
              onClick={onCopyGithub}
              {...cursorProps()}
              className="hover-pop-btn font-mono text-xs bg-[#141417] text-foreground-muted hover:text-foreground border border-[#222227] hover:border-accent/60 px-3 py-1.5 rounded-[2px] flex items-center gap-1.5"
              title="Copy GitHub Repository URL"
              id="nav-copy-github-btn"
            >
              {hasCopiedGithub ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-accent" />
                  <span>GITHUB</span>
                </>
              )}
            </button>

            {/* GitHub Stars */}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              {...cursorProps()}
              className="hover-pop-btn font-mono text-xs bg-[#141417] text-foreground border border-[#222227] hover:border-[#35353d] px-3 py-1.5 rounded-[2px] flex items-center gap-1.5"
            >
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
              <span>3.8k</span>
            </a>

            {/* Quick Download CTA */}
            <a
              href="#downloads"
              {...cursorProps()}
              className="hover-pop-btn font-mono text-xs font-semibold bg-accent text-[#09090b] px-3.5 py-1.5 rounded-[2px] flex items-center gap-1.5 shadow-[2px_2px_0px_#f4f4f7]"
              id="nav-download-btn"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>GET OMNIHOST</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground-muted hover:text-foreground bg-[#141417] border border-[#222227] rounded-[2px]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-accent" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={MOTION_TRANSITION}
            className="lg:hidden border-b border-[#222227] bg-[#09090b] px-4 py-4 space-y-2 font-mono text-xs"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-foreground-muted hover:text-foreground hover:bg-[#141417] border border-transparent hover:border-[#222227] rounded-[2px]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-[#222227] flex flex-col gap-2">
              <button
                onClick={() => {
                  onCopyGithub();
                  setMobileMenuOpen(false);
                }}
                {...cursorProps()}
                className="w-full bg-[#141417] border border-[#222227] text-foreground py-2 px-3 rounded-[2px] flex items-center justify-center gap-2"
              >
                <Copy className="w-3.5 h-3.5 text-accent" />
                COPY GITHUB REPO
              </button>
              <a
                href="#downloads"
                onClick={() => setMobileMenuOpen(false)}
                {...cursorProps()}
                className="w-full bg-accent text-[#09090b] font-bold py-2 px-3 rounded-[2px] flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                DOWNLOAD v2.4.8
              </a>
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
};
