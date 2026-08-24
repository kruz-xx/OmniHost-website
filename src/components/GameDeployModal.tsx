"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Terminal, Server, Cpu, HardDrive, ShieldAlert, Zap } from "lucide-react";
import { GameItem } from "@/types";
import { MOTION_TRANSITION } from "@/lib/motion";

interface GameDeployModalProps {
  game: GameItem | null;
  onClose: () => void;
  onCopySnippet: (text: string, label: string) => void;
}

export const GameDeployModal: React.FC<GameDeployModalProps> = ({
  game,
  onClose,
  onCopySnippet,
}) => {
  const [activeTab, setActiveTab] = useState<"cli" | "omnispec" | "docker">("cli");
  const [copied, setCopied] = useState(false);

  if (!game) return null;

  const cliSnippet = `omni node spawn \\
  --game ${game.id} \\
  --name "${game.name.toLowerCase().replace(/\s+/g, "-")}-cluster-01" \\
  --ram ${game.recommendedRamGb}GB \\
  --port ${game.defaultPort} \\
  --tunnel auto \\
  --backup hourly`;

  const omniSpecSnippet = `version: "2.4"
engine: ${game.containerEngine.toLowerCase().replace(/\s+/g, "-")}
service:
  game: ${game.id}
  port: ${game.defaultPort}
  protocol: ${game.protocol}
governor:
  heap_target_gb: ${game.recommendedRamGb}
  unmapped_sweep_interval: 120s
  core_affinity: [0, 1, 2, 3]
networking:
  ebpf_xdp_filter: true
  mesh_tunnel:
    enabled: true
    vanity_domain: "${game.id}-live.omni.sh"
snapshots:
  backend: zfs
  interval: 1800s
  retain: 48`;

  const dockerSnippet = `services:
  omni-${game.id}:
    image: omnihost/engine-${game.id}:v2.4.8
    container_name: omnihost-${game.id}
    restart: unless-stopped
    ports:
      - "${game.defaultPort}:${game.defaultPort}/udp"
      - "${game.defaultPort}:${game.defaultPort}/tcp"
    environment:
      - OMNI_RAM_GB=${game.recommendedRamGb}
      - OMNI_TICK_RATE=${typeof game.tickRate === "number" ? game.tickRate : 60}
      - OMNI_EBPF_FILTER=1
    volumes:
      - ./data:/server/data
      - ./backups:/server/backups`;

  const currentSnippet =
    activeTab === "cli" ? cliSnippet : activeTab === "omnispec" ? omniSpecSnippet : dockerSnippet;

  const handleCopy = () => {
    onCopySnippet(currentSnippet, `${game.name} ${activeTab.toUpperCase()} Config`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={MOTION_TRANSITION}
        className="bg-[#141417] border border-[#222227] w-full max-w-2xl rounded-[4px] shadow-[6px_6px_0px_#bf5af2] overflow-hidden font-mono"
      >
        {/* Modal Header */}
        <div className="bg-[#09090b] px-5 py-3.5 border-b border-[#222227] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Server className="w-4 h-4 text-accent" />
            <span className="text-sm font-bold text-foreground">
              DEPLOY ENGINE // {game.name.toUpperCase()}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-foreground-muted hover:text-foreground hover:bg-[#1a1a1f] rounded-[2px]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-foreground-muted pb-3 border-b border-[#222227]">
            <div className="flex items-center gap-4">
              <span>PORT: <strong className="text-foreground">{game.defaultPort}</strong></span>
              <span>MEMORY: <strong className="text-accent">{game.recommendedRamGb} GB</strong></span>
              <span>ISOLATION: <strong className="text-foreground">{game.containerEngine}</strong></span>
            </div>
            <span className="px-2 py-0.5 bg-emerald-950/60 border border-emerald-800 text-emerald-400 text-[10px] font-bold rounded-[2px]">
              READY TO SPAWN
            </span>
          </div>

          {/* Config Tabs */}
          <div className="flex items-center gap-2 border-b border-[#222227]">
            <button
              onClick={() => setActiveTab("cli")}
              className={`pb-2 px-3 text-xs font-semibold transition-colors border-b-2 ${
                activeTab === "cli"
                  ? "border-accent text-accent"
                  : "border-transparent text-foreground-muted hover:text-foreground"
              }`}
            >
              CLI COMMAND
            </button>
            <button
              onClick={() => setActiveTab("omnispec")}
              className={`pb-2 px-3 text-xs font-semibold transition-colors border-b-2 ${
                activeTab === "omnispec"
                  ? "border-accent text-accent"
                  : "border-transparent text-foreground-muted hover:text-foreground"
              }`}
            >
              OMNI-SPEC.YAML
            </button>
            <button
              onClick={() => setActiveTab("docker")}
              className={`pb-2 px-3 text-xs font-semibold transition-colors border-b-2 ${
                activeTab === "docker"
                  ? "border-accent text-accent"
                  : "border-transparent text-foreground-muted hover:text-foreground"
              }`}
            >
              DOCKER COMPOSE
            </button>
          </div>

          {/* Code View Area */}
          <div className="relative bg-[#09090b] border border-[#222227] rounded-[2px] p-3 text-xs text-[#d1d1d6] overflow-x-auto">
            <pre className="text-[11px] leading-relaxed select-all">
              <code>{currentSnippet}</code>
            </pre>
            <button
              onClick={handleCopy}
              className="hover-pop-btn absolute top-2.5 right-2.5 bg-[#141417] border border-[#222227] hover:border-accent text-foreground px-2.5 py-1 rounded-[2px] text-[11px] flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-accent" />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>

          {/* Supported Mod Loaders */}
          <div>
            <span className="text-[10px] text-foreground-muted block mb-1.5 uppercase font-semibold">
              Supported Engine Loaders & Hooks
            </span>
            <div className="flex flex-wrap gap-1.5">
              {game.modLoaders.map((loader) => (
                <span
                  key={loader}
                  className="px-2 py-0.5 bg-[#1a1a20] border border-[#222227] text-foreground-muted text-[10px] rounded-[2px]"
                >
                  {loader}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#09090b] px-5 py-3 border-t border-[#222227] flex items-center justify-between">
          <span className="text-[11px] text-foreground-muted">
            Auto-tunnels via WireGuard eBPF fastpath
          </span>
          <button
            onClick={onClose}
            className="hover-pop-btn bg-[#141417] hover:bg-accent hover:text-[#09090b] text-foreground text-xs px-4 py-1.5 rounded-[2px] border border-[#222227] font-semibold"
          >
            DISMISS
          </button>
        </div>
      </motion.div>
    </div>
  );
};
