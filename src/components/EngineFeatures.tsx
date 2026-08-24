"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  HardDrive,
  Cpu,
  Layers,
  Globe,
  Radio,
  FileCode,
  CheckCircle2,
  Workflow,
  Sparkles,
  Lock,
  GitPullRequest,
} from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";
import { MOTION_TRANSITION, POP_IN_VARIANTS, POP_IN_STAGGER_CONTAINER } from "@/lib/motion";

export const EngineFeatures: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const features = [
    {
      index: "01",
      title: "Sub-5ms WireGuard & eBPF Mesh Tunneling",
      subtitle: "NAT-Traversal Without Open Router Ports",
      icon: Radio,
      badge: "NETWORKING",
      description:
        "Every OmniHost instance acts as an encrypted P2P peer. By injecting custom eBPF XDP packet bypass rules directly into the Linux kernel socket layer, incoming player UDP streams bypass standard userspace socket bottlenecks, delivering raw, unadulterated wire speed.",
      points: [
        "Eliminates manual router port forwarding & dynamic DNS setups",
        "Deterministic eBPF XDP hook bypasses standard kernel networking overhead",
        "Automated STUN/TURN failover for strict symmetrical NAT topologies",
        "Unique instant vanity domains (e.g. yourserver.omni.sh:25565)",
      ],
      telemetry: "PACKET LATENCY: 2.1ms // eBPF FILTER: ACTIVE // ZERO-PORT-FORWARD",
    },
    {
      index: "02",
      title: "Dynamic Resource Governor & Leak Purge",
      subtitle: "Kernel-Level Heap & Unreal Engine 5 Reclamation",
      icon: Cpu,
      badge: "PERFORMANCE",
      description:
        "Game servers are notorious for unmapped heap leaks. The OmniHost Governor monitors dirty page thresholds. For Java engines (Minecraft), it schedules concurrent G1GC/ZGC cycles. For UE5 dedicated servers (Palworld), it triggers atomic unmapped asset sweeps without dropping connected sockets.",
      points: [
        "Dynamic dirty page sweeps prevent multi-hour memory bloat crashes",
        "Cgroups v2 memory.max boundaries prevent OS Kernel OOM Panics",
        "CPU core affinity pinning for game tick threads",
        "Configurable soft and hard thermal throttling thresholds",
      ],
      telemetry: "HEAP PURGE: AUTO // CGROUPS_V2: ENFORCED // CORE_AFFINITY: PINNED",
    },
    {
      index: "03",
      title: "Atomic ZFS Snapshots & Instant Rollbacks",
      subtitle: "Zero-Downtime Hot Backups with Copy-on-Write",
      icon: HardDrive,
      badge: "DATA INTEGRITY",
      description:
        "Corrupted world save files and accidental griefing are historical problems. OmniHost leverages Copy-on-Write ZFS block storage underneath container volumes. Hot snapshots are created atomically in under 2 seconds without freezing game ticks.",
      points: [
        "Sub-2-second atomic snapshot creation without game tick pausing",
        "Zero redundant disk storage via block-level deduplication",
        "One-click point-in-time state rollbacks from the CLI",
        "Automated continuous replication to encrypted remote S3 cold targets",
      ],
      telemetry: "STORAGE_DRIVER: ZFS-CoW // SNAPSHOT_RTT: 1.2s // ENCRYPTION: AES-256-GCM",
    },
    {
      index: "04",
      title: "Cgroups v2 Sandboxing & Bare-Metal Speed",
      subtitle: "Zero Virtualization Penalty, Raw System Calls",
      icon: ShieldCheck,
      badge: "ARCHITECTURE",
      description:
        "Unlike heavy virtual machines or bloated cloud hypervisors, OmniHost launches processes directly on the host kernel inside lightweight cgroups v2 resource namespaces. Your game engine gets 100% direct access to the CPU L3 cache and NVMe bus.",
      points: [
        "100% bare-metal CPU throughput with zero virtualization layer penalty",
        "Strict per-game memory, IOPS, and network bandwidth quotas",
        "Kernel security seccomp profiles prevent malicious mod execution",
        "Native NUMA node awareness for multi-socket AMD EPYC & Intel Xeon rigs",
      ],
      telemetry: "SANDBOX: CGROUPS_V2 // HYPERVISOR_OVERHEAD: 0.00% // NUMA: AWARE",
    },
  ];

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[#222227] bg-[#09090b] tech-grid-bg">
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
            <span>CORE ARCHITECTURE</span>
            <span className="text-[#62626b]">// 02_ENGINE_INSTRUMENTATION</span>
          </div>
          <h2 className="font-mono font-black text-3xl sm:text-4xl text-[#f4f4f7] tracking-tight uppercase">
            A High-Utility Technical Instrument
          </h2>
          <p className="text-[#8a8a93] font-sans text-sm sm:text-base mt-2 max-w-2xl">
            Built from scratch in Rust and eBPF to deliver the absolute minimum latency and maximum stability for dedicated multiplayer games.
          </p>
        </motion.div>

        {/* Interactive Feature Architecture Grid */}
        <motion.div variants={POP_IN_VARIANTS} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Feature Selector Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3 font-mono">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              const isSelected = activeTab === idx;
              return (
                <button
                  key={feat.index}
                  onClick={() => setActiveTab(idx)}
                  className={`hover-pop-card text-left p-4 rounded-[4px] border transition-all ${
                    isSelected
                      ? "bg-[#141417] border-accent shadow-[3px_3px_0px_#bf5af2]"
                      : "bg-[#101013] border-[#222227] hover:border-[#35353d] text-foreground-muted"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-accent">{feat.index} //</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-[#09090b] border border-[#222227] text-foreground-muted rounded-[2px]">
                      {feat.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-[2px] border ${
                        isSelected
                          ? "bg-accent text-[#09090b] border-accent"
                          : "bg-[#141417] text-accent border-[#222227]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{feat.title}</div>
                      <div className="text-xs text-[#8a8a93] font-sans mt-0.5">{feat.subtitle}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Feature Inspector Spotlight Card */}
          <div className="lg:col-span-7">
            <SpotlightCard
              showReticles
              className="p-8 h-full flex flex-col justify-between border-[#222227] bg-[#141417]"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between pb-4 border-b border-[#222227] font-mono text-xs text-foreground-muted mb-6">
                  <div className="flex items-center gap-2">
                    <span className="text-accent font-bold">INSPECTOR_ACTIVE:</span>
                    <span className="text-foreground font-semibold">
                      FEATURE_{features[activeTab].index}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-[#09090b] border border-[#222227] text-accent text-[10px] font-bold rounded-[2px]">
                    {features[activeTab].badge}
                  </span>
                </div>

                <h3 className="font-mono font-black text-2xl text-foreground mb-3 tracking-tight">
                  {features[activeTab].title}
                </h3>
                <p className="text-foreground-muted text-sm sm:text-base font-sans leading-relaxed mb-6">
                  {features[activeTab].description}
                </p>

                {/* Key Points Checklist */}
                <div className="space-y-3 font-mono text-xs mb-8">
                  {features[activeTab].points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground leading-relaxed">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real-time Telemetry Status Bar */}
              <div className="bg-[#09090b] p-3.5 rounded-[2px] border border-[#222227] font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-accent text-[11px] truncate">
                  {features[activeTab].telemetry}
                </div>
                <div className="text-emerald-400 text-[10px] font-bold flex items-center gap-1.5 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  VERIFIED_SUBSYSTEM
                </div>
              </div>
            </SpotlightCard>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
