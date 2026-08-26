"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Zap,
} from "lucide-react";
import { GITHUB_REPO_URL, CURRENT_VERSION } from "@/lib/constants";
import { MOTION_TRANSITION } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface NavbarProps {
  onCopyGithub?: () => void;
  hasCopiedGithub?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onCopyGithub,
  hasCopiedGithub: externalHasCopied,
}) => {
  const pathname = usePathname();
  const { cursorProps } = useCursor();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [latency, setLatency] = useState(3.2);
  const [internalCopied, setInternalCopied] = useState(false);

  const hasCopied = externalHasCopied !== undefined ? externalHasCopied : internalCopied;

  const handleHomeClick = () => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const handleCopy = () => {
    if (onCopyGithub) {
      onCopyGithub();
    } else {
      navigator.clipboard.writeText(GITHUB_REPO_URL);
      setInternalCopied(true);
      setTimeout(() => setInternalCopied(false), 2500);
    }
  };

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
    { label: "OVERVIEW", href: "/" },
    { label: "SHOWCASE", href: "/showcase" },
    { label: "FEATURES", href: "/features" },
    { label: "ARCHITECTURE", href: "/architecture" },
    { label: "DOWNLOADS", href: "/downloads" },
    { label: "CONTRIBUTORS", href: "/contributors" },
    { label: "FAQ", href: "/faq" },
  ];

  return (
    <>
      {/* Top Telemetry Header Bar */}
      <div className="bg-[#060608] border-b border-[#22222a] text-xs font-mono py-1 px-4 text-[#8a8a93] overflow-hidden select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-[11px] tracking-wider">
            <span className="flex items-center gap-1.5 text-foreground font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff9d] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff9d]"></span>
              </span>
              <span className="text-[#00ff9d]">DAEMON FABRIC: ONLINE</span>
            </span>
            <span className="hidden sm:inline-block text-[#22222a]">|</span>
            <span className="hidden sm:inline-block">NODE: US-EAST-01</span>
            <span className="hidden md:inline-block text-[#22222a]">|</span>
            <span className="hidden md:inline-block text-[#bf5af2] font-semibold">
              REL: {CURRENT_VERSION}
            </span>
            <span className="hidden lg:inline-block text-[#22222a]">|</span>
            <span className="hidden lg:inline-block text-foreground/80">
              RTT: {latency}ms
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <span className="hidden sm:inline text-foreground-muted">
              ARCH: eBPF + Cgroups v2
            </span>
            <a
              href={`${GITHUB_REPO_URL}/releases`}
              target="_blank"
              rel="noreferrer"
              {...cursorProps()}
              className="text-[#bf5af2] hover:underline flex items-center gap-1 font-bold"
            >
              RELEASE NOTES
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Global Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#060608]/95 backdrop-blur-md border-b border-[#22222a] shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
            : "bg-[#060608] border-b border-[#22222a]/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <Link
            href="/"
            onClick={handleHomeClick}
            {...cursorProps()}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-8 h-8 bg-[#111115] border border-[#22222a] group-hover:border-[#bf5af2] flex items-center justify-center rounded-[2px] transition-colors relative shadow-[2px_2px_0px_#bf5af2]">
              <Server className="w-4 h-4 text-[#bf5af2]" />
              <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-[#00ff9d] rounded-[1px]" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-black text-base tracking-widest text-[#f4f4f7] flex items-center gap-1.5">
                OMNI<span className="text-[#bf5af2]">HOST</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 font-mono text-xs tracking-wider">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={link.href === "/" ? handleHomeClick : undefined}
                  {...cursorProps()}
                  className={`px-3 py-1.5 rounded-[2px] transition-all relative ${
                    isActive
                      ? "bg-[#17171d] text-[#00ff9d] font-bold border border-[#00ff9d]/40 shadow-[0_0_10px_rgba(0,255,157,0.15)]"
                      : "text-foreground-muted hover:text-foreground hover:bg-[#111115] border border-transparent hover:border-[#22222a]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-[2px] bg-[#00ff9d] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Copy GitHub repo */}
            <button
              onClick={handleCopy}
              {...cursorProps()}
              className="hover-pop-btn font-mono text-xs bg-[#111115] text-foreground-muted hover:text-foreground border border-[#22222a] hover:border-[#bf5af2]/60 px-3 py-1.5 rounded-[2px] flex items-center gap-1.5"
              title="Copy GitHub Repository URL"
              id="nav-copy-github-btn"
            >
              {hasCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00ff9d]" />
                  <span className="text-[#00ff9d] font-bold">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#bf5af2]" />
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
              className="hover-pop-btn font-mono text-xs bg-[#111115] text-foreground border border-[#22222a] hover:border-[#35353d] px-3 py-1.5 rounded-[2px] flex items-center gap-1.5"
            >
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
              <span>3.8k</span>
            </a>

            {/* Quick Download CTA */}
            <Link
              href="/downloads"
              {...cursorProps()}
              className="hover-pop-btn font-mono text-xs font-bold bg-[#bf5af2] text-[#060608] px-3.5 py-1.5 rounded-[2px] flex items-center gap-1.5 shadow-[2px_2px_0px_#f4f4f7]"
              id="nav-download-btn"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>GET OMNIHOST</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground-muted hover:text-foreground bg-[#111115] border border-[#22222a] rounded-[2px]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-[#bf5af2]" />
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
            className="lg:hidden border-b border-[#22222a] bg-[#060608] px-4 py-4 space-y-2 font-mono text-xs"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-[2px] ${
                    isActive
                      ? "bg-[#17171d] text-[#00ff9d] font-bold border border-[#00ff9d]/30"
                      : "text-foreground-muted hover:text-foreground hover:bg-[#111115] border border-transparent hover:border-[#22222a]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-[#22222a] flex flex-col gap-2">
              <button
                onClick={() => {
                  handleCopy();
                  setMobileMenuOpen(false);
                }}
                {...cursorProps()}
                className="w-full bg-[#111115] border border-[#22222a] text-foreground py-2 px-3 rounded-[2px] flex items-center justify-center gap-2 font-bold"
              >
                <Copy className="w-3.5 h-3.5 text-[#bf5af2]" />
                COPY GITHUB REPO
              </button>
              <Link
                href="/downloads"
                onClick={() => setMobileMenuOpen(false)}
                {...cursorProps()}
                className="w-full bg-[#bf5af2] text-[#060608] font-bold py-2 px-3 rounded-[2px] flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                DOWNLOAD v{CURRENT_VERSION}
              </Link>
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
};
