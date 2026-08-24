"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Network,
  Activity,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Server,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";
import { MOTION_TRANSITION, POP_IN_VARIANTS, POP_IN_STAGGER_CONTAINER } from "@/lib/motion";

export const TelemetryHud: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string>("ebpf");

  const nodes = [
    {
      id: "client",
      title: "01. CLIENT CONNECTION",
      type: "UDP / TCP STREAM",
      desc: "Incoming player packets routed through encrypted WireGuard peer token or zero-config vanity mesh address.",
      metric: "LATENCY: 1.8ms",
    },
    {
      id: "ebpf",
      title: "02. eBPF XDP BYPASS",
      type: "KERNEL-LEVEL HOOK",
      desc: "Direct memory access bypasses normal socket buffer allocations. Filters invalid packets at NIC driver level in <0.02μs.",
      metric: "FILTER TIME: 0.018μs",
    },
    {
      id: "governor",
      title: "03. RESOURCE GOVERNOR",
      type: "NUMA CORE AFFINITY",
      desc: "Pins dedicated game loops to dedicated L3 cache CPU threads. Regulates heap allocation & deflates dirty UE5 pages.",
      metric: "CACHE HIT: 99.4%",
    },
    {
      id: "engine",
      title: "04. GAME PROCESS ENGINE",
      type: "BARE-METAL NAMESPACE",
      desc: "Game server runs in lightweight cgroups v2 sandbox with direct access to GPU/CPU hardware acceleration.",
      metric: "TICK ACCURACY: 99.98%",
    },
  ];

  const benchmarks = [
    { label: "Idle RAM Overhead", omni: "16.4 MB", pterodactyl: "420.0 MB", amp: "680.0 MB", win: "OmniHost is 25x lighter" },
    { label: "UDP Packet Jitter", omni: "0.18 ms", pterodactyl: "3.40 ms", amp: "4.10 ms", win: "Sub-millisecond wire speed" },
    { label: "Autosave World Lock", omni: "0 ms (ZFS)", pterodactyl: "1,200 ms", amp: "1,850 ms", win: "Zero-lag hot snapshotting" },
    { label: "Spin-up Cold Time", omni: "0.42 s", pterodactyl: "8.60 s", amp: "12.4 s", win: "Instant microVM boot" },
  ];

  return (
    <section id="architecture" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[#222227] bg-[#09090b] relative">
      <motion.div
        variants={POP_IN_STAGGER_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={POP_IN_VARIANTS} className="mb-16">
          <div className="flex items-center gap-2 text-xs font-mono text-accent mb-2">
            <span className="w-1.5 h-1.5 bg-accent" />
            <span>TOPOLOGY & BENCHMARKS</span>
            <span className="text-[#62626b]">// 03_PACKET_PIPELINE</span>
          </div>
          <h2 className="font-mono font-black text-3xl sm:text-4xl text-[#f4f4f7] tracking-tight uppercase">
            Zero-Overhead Packet Architecture
          </h2>
          <p className="text-[#8a8a93] font-sans text-sm sm:text-base mt-2 max-w-2xl">
            How OmniHost bypasses legacy hypervisor layers to deliver raw bare-metal execution and deterministic tick rates.
          </p>
        </motion.div>

        {/* Interactive Pipeline Flow */}
        <motion.div variants={POP_IN_STAGGER_CONTAINER} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16 font-mono">
          {nodes.map((node, i) => {
            const isSelected = selectedNode === node.id;
            return (
              <button
                key={node.id}
                onClick={() => setSelectedNode(node.id)}
                className={`hover-pop-card p-4 rounded-[4px] border text-left flex flex-col justify-between transition-all relative ${
                  isSelected
                    ? "bg-[#141417] border-accent shadow-[3px_3px_0px_#bf5af2]"
                    : "bg-[#101013] border-[#222227] hover:border-[#35353d]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] text-foreground-muted mb-2">
                    <span className="text-accent font-bold">{node.type}</span>
                    <span>STAGE 0{i + 1}</span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground mb-2">{node.title}</h4>
                  <p className="text-xs text-[#8a8a93] font-sans leading-relaxed">{node.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#222227] flex items-center justify-between text-[10px]">
                  <span className="text-emerald-400 font-bold">{node.metric}</span>
                  {i < 3 && (
                    <ArrowRight className="w-3.5 h-3.5 text-foreground-muted hidden md:inline-block" />
                  )}
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Benchmark Matrix vs Legacy Panels */}
        <motion.div variants={POP_IN_VARIANTS}>
          <SpotlightCard showReticles className="p-8 border-[#222227] bg-[#141417]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#222227] gap-4">
              <div>
                <span className="text-xs font-mono text-accent font-bold">HARDWARE EFFICIENCY MATRIX</span>
                <h3 className="font-mono font-black text-2xl text-foreground mt-1 uppercase tracking-tight">
                  Bare-Metal Benchmarks vs Legacy Panels
                </h3>
              </div>
              <span className="font-mono text-xs text-foreground-muted px-3 py-1 bg-[#09090b] border border-[#222227] rounded-[2px]">
                TEST_RUN: AMD EPYC 9654 // 64-PLAYER STRESS TEST
              </span>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-[#222227] text-foreground-muted text-[11px]">
                    <th className="py-3 px-4">METRIC / WORKLOAD</th>
                    <th className="py-3 px-4 text-accent font-bold">OMNIHOST ENGINE</th>
                    <th className="py-3 px-4">PTERODACTYL (DOCKER)</th>
                    <th className="py-3 px-4">AMP / GSM PANEL</th>
                    <th className="py-3 px-4 text-emerald-400">ENGINE ADVANTAGE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222227]">
                  {benchmarks.map((b, idx) => (
                    <tr key={idx} className="hover:bg-[#18181f] transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-foreground">{b.label}</td>
                      <td className="py-3.5 px-4 text-accent font-black text-sm bg-accent/5">
                        {b.omni}
                      </td>
                      <td className="py-3.5 px-4 text-foreground-muted">{b.pterodactyl}</td>
                      <td className="py-3.5 px-4 text-foreground-muted">{b.amp}</td>
                      <td className="py-3.5 px-4 text-emerald-400 font-bold flex items-center gap-1.5">
                        <Zap className="w-3 h-3 text-emerald-400" />
                        {b.win}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </section>
  );
};
