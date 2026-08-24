"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Server,
  Zap,
  Cpu,
  Layers,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Terminal,
  Activity,
  Download,
  Users,
  HelpCircle,
  Play,
  ExternalLink,
  Flame,
  Globe,
} from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { SpotlightCard } from "@/components/SpotlightCard";
import { NotificationToast, ToastMessage } from "@/components/NotificationToast";
import { GAMES_DATA, CURRENT_VERSION, GITHUB_REPO_URL } from "@/lib/constants";
import { useCursor } from "@/context/CursorContext";

export default function HomePage() {
  const { cursorProps } = useCursor();
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((type: ToastMessage["type"], title: string, description?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const handleTriggerDownload = useCallback(
    (osName: string) => {
      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#bf5af2", "#f4f4f7", "#00ff9d"],
          disableForReducedMotion: true,
        });
      } catch (e) {
        // Fallback
      }

      addToast(
        "success",
        `INITIALIZING ${osName.toUpperCase()} DOWNLOAD`,
        `OmniHost-${CURRENT_VERSION} binary package dispatched.`
      );
    },
    [addToast]
  );

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f4f7] selection:bg-[#bf5af2] selection:text-[#060608]">
      <NotificationToast toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />

      {/* 01. The Cinematic "Video Intro" Homepage Hero (Time-sequenced, No scroll locks) */}
      <CinematicHero onTriggerDownload={handleTriggerDownload} />

      {/* 
        CRITICAL RULE APPLIED:
        Below-the-fold content uses non-blocking whileInView with viewport={{ once: true }}.
        Zero scrollbar locks or hijacked scroll behavior.
      */}

      {/* 02. Showcase Preview Strip */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#22222a] bg-[#060608] relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#00ff9d] mb-2">
                <span className="w-1.5 h-1.5 bg-[#00ff9d]" />
                <span>DAEMON CATALOG PREVIEW</span>
                <span className="text-[#62626b]">// 01_ENGINES</span>
              </div>
              <h2 className="font-mono font-black text-2xl sm:text-4xl text-[#f4f4f7] uppercase tracking-tight">
                Extreme Load Presets
              </h2>
            </div>
            <Link
              href="/showcase"
              {...cursorProps()}
              className="hover-pop-btn inline-flex items-center gap-2 px-4 py-2 bg-[#111115] border border-[#22222a] hover:border-[#00ff9d] text-foreground font-mono text-xs rounded-[2px]"
            >
              <span>VIEW ALL ENGINES & PRESETS</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00ff9d]" />
            </Link>
          </motion.div>

          {/* Quick Showcase Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GAMES_DATA.slice(0, 3).map((game, idx) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <SpotlightCard showReticles className="hover-pop-card p-6 border-[#22222a] bg-[#111115] flex flex-col justify-between h-full group">
                  <div>
                    <div className="flex items-center justify-between mb-3 font-mono text-xs">
                      <span className="px-2 py-0.5 bg-[#060608] border border-[#22222a] text-[#f4f4f7] rounded-[2px] uppercase text-[10px]">
                        {game.category}
                      </span>
                      <span className="text-[#00ff9d] text-[11px] font-bold">
                        {game.status}
                      </span>
                    </div>

                    <h3 className="font-mono font-black text-xl text-[#f4f4f7] mb-1">
                      {game.name}
                    </h3>
                    <p className="text-xs text-[#8a8a93] font-sans line-clamp-2 mb-4 leading-relaxed">
                      {game.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 bg-[#060608] p-2.5 rounded-[2px] border border-[#22222a] font-mono text-xs mb-4">
                      <div>
                        <span className="text-[10px] text-foreground-muted block">PORT</span>
                        <span className="text-foreground font-bold">:{game.defaultPort}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-foreground-muted block">RAM SPEC</span>
                        <span className="text-[#bf5af2] font-bold">{game.recommendedRamGb} GB</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/showcase"
                    {...cursorProps()}
                    className="hover-pop-btn w-full bg-[#17171d] hover:bg-[#bf5af2] text-[#f4f4f7] hover:text-[#060608] font-mono font-bold text-xs py-2 px-3 rounded-[2px] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>INSPECT DAEMON CONFIG</span>
                  </Link>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Engine Capabilities & Architecture Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#22222a] bg-[#09090d] relative overflow-hidden">
        <div className="absolute inset-0 tech-grid-bg opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#bf5af2] mb-2">
                <span className="w-1.5 h-1.5 bg-[#bf5af2]" />
                <span>CORE SUBSYSTEMS</span>
                <span className="text-[#62626b]">// 02_ARCHITECTURE</span>
              </div>
              <h2 className="font-mono font-black text-2xl sm:text-4xl text-[#f4f4f7] uppercase tracking-tight">
                Kernel-Level Performance
              </h2>
            </div>
            <Link
              href="/features"
              {...cursorProps()}
              className="hover-pop-btn inline-flex items-center gap-2 px-4 py-2 bg-[#111115] border border-[#22222a] hover:border-[#bf5af2] text-foreground font-mono text-xs rounded-[2px]"
            >
              <span>DEEP DIVE FEATURES</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#bf5af2]" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            {[
              {
                icon: <Zap className="w-5 h-5 text-[#00ff9d]" />,
                title: "eBPF Socket Tunneling",
                desc: "Sub-5ms packet routing through native XDP socket hooks, eliminating user-space latency bottlenecks completely.",
                link: "/features",
                tag: "01 // NETWORKING",
                color: "#00ff9d",
              },
              {
                icon: <Cpu className="w-5 h-5 text-[#bf5af2]" />,
                title: "Dynamic Cgroups Governor",
                desc: "Real-time heap memory compaction and adaptive garbage collection governor preventing Java/Unreal memory leaks.",
                link: "/architecture",
                tag: "02 // MEMORY",
                color: "#bf5af2",
              },
              {
                icon: <Layers className="w-5 h-5 text-[#38bdf8]" />,
                title: "Atomic ZFS Snapshots",
                desc: "Crash-consistent world rollbacks in 0.08 seconds without restarting or taking the daemon process offline.",
                link: "/features",
                tag: "03 // PERSISTENCE",
                color: "#38bdf8",
              },
            ].map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
              >
                <SpotlightCard showReticles className="hover-pop-card p-6 border-[#22222a] bg-[#111115] flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2.5 bg-[#060608] border border-[#22222a] rounded-[2px]">
                        {feat.icon}
                      </div>
                      <span className="text-[10px] text-[#62626b] font-bold">{feat.tag}</span>
                    </div>

                    <h3 className="font-bold text-lg text-[#f4f4f7] mb-2">{feat.title}</h3>
                    <p className="text-xs text-[#8a8a93] font-sans leading-relaxed mb-6">
                      {feat.desc}
                    </p>
                  </div>

                  <Link
                    href={feat.link}
                    {...cursorProps()}
                    className="hover-pop-btn inline-flex items-center gap-1.5 text-xs text-foreground hover:text-[#00ff9d] transition-colors"
                  >
                    <span>EXPLORE TECHNICAL SPEC</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#00ff9d]" />
                  </Link>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Multi-Page Navigation Hub & Direct Links */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-[#22222a] bg-[#060608] relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00ff9d] mb-2">
              <span className="w-1.5 h-1.5 bg-[#00ff9d]" />
              <span>NAVIGATION MATRIX</span>
              <span className="text-[#62626b]">// 03_PAGES</span>
            </div>
            <h2 className="font-mono font-black text-2xl sm:text-4xl text-[#f4f4f7] uppercase tracking-tight">
              Explore the Ecosystem
            </h2>
            <p className="text-[#8a8a93] font-sans text-sm mt-2">
              Fast, dedicated pages for every aspect of the OmniHost bare-metal server infrastructure.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 font-mono">
            {[
              {
                title: "Game Showcase",
                path: "/showcase",
                desc: "Live interactive engine canvases, Steam-style templates, and deploy configurations.",
                badge: "5+ ENGINES",
                color: "#bf5af2",
              },
              {
                title: "Features Inspector",
                path: "/features",
                desc: "Dynamic memory governors, eBPF socket filters, and Cgroups v2 resource quotas.",
                badge: "KERNEL READY",
                color: "#00ff9d",
              },
              {
                title: "Architecture & HUD",
                path: "/architecture",
                desc: "Topological mesh visualizer, eBPF kernel flow, and benchmark latency charts.",
                badge: "SUB-5MS",
                color: "#38bdf8",
              },
              {
                title: "Downloads & CLI",
                path: "/downloads",
                desc: "Multi-OS verified binary releases (Windows, Linux, macOS, Docker) and package managers.",
                badge: "v2.4.8",
                color: "#bf5af2",
              },
              {
                title: "Core Contributors",
                path: "/contributors",
                desc: "Distributed systems maintainers, kernel hackers, commit metrics, and RFCs.",
                badge: "OPEN SOURCE",
                color: "#00ff9d",
              },
              {
                title: "FAQ & Support",
                path: "/faq",
                desc: "Technical troubleshooting, system requirements, and GitHub issue tracker bridge.",
                badge: "24/7 DISPATCH",
                color: "#38bdf8",
              },
            ].map((route, idx) => (
              <motion.div
                key={route.path}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link
                  href={route.path}
                  {...cursorProps()}
                  className="block h-full"
                >
                  <SpotlightCard showReticles className="hover-pop-card p-6 border-[#22222a] bg-[#111115] hover:border-[#bf5af2] h-full flex flex-col justify-between group transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-[2px] bg-[#060608] border border-[#22222a]"
                          style={{ color: route.color }}
                        >
                          {route.badge}
                        </span>
                        <ArrowRight className="w-4 h-4 text-foreground-muted group-hover:text-[#bf5af2] group-hover:translate-x-1 transition-all" />
                      </div>

                      <h3 className="font-bold text-lg text-[#f4f4f7] group-hover:text-[#00ff9d] transition-colors mb-2">
                        {route.title}
                      </h3>
                      <p className="text-xs text-[#8a8a93] font-sans leading-relaxed">
                        {route.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#22222a] text-[11px] text-[#62626b] flex items-center justify-between">
                      <span>ROUTE: {route.path}</span>
                      <span className="text-[#00ff9d] font-bold">ENTER &rarr;</span>
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Quick Terminal Installation CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#09090d] relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center font-mono">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-12 bg-[#111115] border border-[#22222a] rounded-[4px] shadow-[4px_4px_0px_#bf5af2] relative"
          >
            <div className="inline-flex items-center gap-2 text-xs text-[#00ff9d] mb-4">
              <Terminal className="w-4 h-4" />
              <span>READY TO DEPLOY BARE-METAL INFRASTRUCTURE?</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#f4f4f7] uppercase tracking-tight mb-4">
              Orchestrate High-Performance Game Daemons
            </h2>
            <p className="text-xs sm:text-sm text-[#8a8a93] font-sans max-w-xl mx-auto mb-8 leading-relaxed">
              Zero configuration mesh routing, instant container isolation, and sub-5ms packet forwarding for your gaming clusters.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/downloads"
                {...cursorProps()}
                className="hover-pop-btn w-full sm:w-auto bg-[#bf5af2] hover:bg-[#cf74f7] text-[#060608] font-bold text-sm px-8 py-3.5 rounded-[2px] flex items-center justify-center gap-2 shadow-[3px_3px_0px_#f4f4f7]"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD BINARY v{CURRENT_VERSION}</span>
              </Link>
              <Link
                href="/showcase"
                {...cursorProps()}
                className="hover-pop-btn w-full sm:w-auto bg-[#17171d] hover:bg-[#1e1e26] text-[#f4f4f7] font-bold text-sm px-6 py-3.5 rounded-[2px] border border-[#22222a] flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 text-[#00ff9d]" />
                <span>VIEW GAME DEMOS</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
