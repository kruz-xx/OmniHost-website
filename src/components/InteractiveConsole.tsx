"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Terminal as TerminalIcon,
  Play,
  Square,
  RefreshCw,
  Cpu,
  HardDrive,
  Activity,
  ShieldCheck,
  Zap,
  Globe,
  Layers,
} from "lucide-react";
import { MOTION_TRANSITION } from "@/lib/motion";

interface LogLine {
  id: string;
  timestamp: string;
  level: "INFO" | "WARN" | "SYS" | "SUCCESS";
  tag: string;
  message: string;
}

export const InteractiveConsole: React.FC = () => {
  const [activeServer, setActiveServer] = useState<"minecraft" | "palworld" | "dayz">("minecraft");
  const [serverStatus, setServerStatus] = useState<Record<string, "RUNNING" | "STOPPED" | "STARTING">>({
    minecraft: "RUNNING",
    palworld: "RUNNING",
    dayz: "RUNNING",
  });
  const [cpuUsage, setCpuUsage] = useState(14.8);
  const [ramUsage, setRamUsage] = useState(5.4);
  const [tps, setTps] = useState(20.0);
  const [activePlayers, setActivePlayers] = useState(42);
  const [packetsPerSec, setPacketsPerSec] = useState(1420);
  const [commandInput, setCommandInput] = useState("");
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: "1",
      timestamp: "15:58:02.104",
      level: "SYS",
      tag: "DAEMON",
      message: "omnihostd v2.4.8 initialized on /var/run/omnihost.sock (Cgroups v2 enabled)",
    },
    {
      id: "2",
      timestamp: "15:58:02.140",
      level: "INFO",
      tag: "eBPF",
      message: "Hooked XDP bypass filter on eth0: sub-5ms packet routing active",
    },
    {
      id: "3",
      timestamp: "15:58:03.490",
      level: "SUCCESS",
      tag: "TUNNEL",
      message: "Mesh node connected: valkyrie-smp.omni.sh -> 127.0.0.1:25565 [RTT 2.4ms]",
    },
    {
      id: "4",
      timestamp: "15:58:04.012",
      level: "INFO",
      tag: "GOVERNOR",
      message: "Heap governor allocated 8192MB with G1GC parallel threads pinned to Cores 4-7",
    },
    {
      id: "5",
      timestamp: "15:58:05.882",
      level: "INFO",
      tag: "ENGINE",
      message: "Paper 1.21.4 loaded 32 plugins, world 'world_nether' pre-cached in memory",
    },
  ]);

  const logEndRef = useRef<HTMLDivElement>(null);

  // Live telemetry oscillation
  useEffect(() => {
    const interval = setInterval(() => {
      if (serverStatus[activeServer] === "RUNNING") {
        setCpuUsage((prev) => +(Math.max(8, Math.min(38, prev + (Math.random() - 0.48) * 3.5))).toFixed(1));
        setPacketsPerSec((prev) => Math.max(900, Math.min(2800, Math.floor(prev + (Math.random() - 0.5) * 80))));
        setTps((prev) => {
          if (activeServer === "minecraft") return 20.0;
          if (activeServer === "palworld") return 60.0;
          return 120.0;
        });
      }
    }, 1400);
    return () => clearInterval(interval);
  }, [activeServer, serverStatus]);

  const toggleServer = (gameKey: "minecraft" | "palworld" | "dayz") => {
    const current = serverStatus[gameKey];
    if (current === "RUNNING") {
      setServerStatus((prev) => ({ ...prev, [gameKey]: "STOPPED" }));
      addLog("WARN", "ENGINE", `Process SIGTERM dispatched for ${gameKey.toUpperCase()} dedicated node.`);
    } else {
      setServerStatus((prev) => ({ ...prev, [gameKey]: "STARTING" }));
      addLog("SYS", "DAEMON", `Spawning isolated namespace container for ${gameKey.toUpperCase()}...`);
      setTimeout(() => {
        setServerStatus((prev) => ({ ...prev, [gameKey]: "RUNNING" }));
        addLog("SUCCESS", "ENGINE", `${gameKey.toUpperCase()} daemon successfully bound and listening for packets.`);
      }, 1200);
    }
  };

  const addLog = (level: LogLine["level"], tag: string, message: string) => {
    const now = new Date();
    const timeStr = `${now.toTimeString().split(" ")[0]}.${String(now.getMilliseconds()).padStart(3, "0")}`;
    setLogs((prev) => [
      ...prev.slice(-40),
      {
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        level,
        tag,
        message,
      },
    ]);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;

    const cmd = commandInput.trim();
    addLog("INFO", "CLI", `$ ${cmd}`);

    if (cmd === "help") {
      addLog("SYS", "HELP", "Commands: status, snapshot, gc-clean, ping, restart, clear");
    } else if (cmd === "clear") {
      setLogs([]);
    } else if (cmd.startsWith("snapshot")) {
      addLog("SUCCESS", "ZFS", "Created atomic snapshot 'snap-20260824-1558' (1.42s, delta: 18MB)");
    } else if (cmd.startsWith("gc-clean")) {
      addLog("SUCCESS", "GOVERNOR", "Forced dirty page compaction: reclaimed 1,280MB unmapped heap memory.");
      setRamUsage((prev) => Math.max(3.2, +(prev - 1.2).toFixed(1)));
    } else if (cmd === "status") {
      addLog("INFO", "STATUS", `Nodes: 3 active | RAM: ${ramUsage}GB / 16GB | Mesh: Healthy (eBPF active)`);
    } else {
      addLog("WARN", "CLI", `Command executed: '${cmd}' dispatched to OmniHost RPC daemon.`);
    }
    setCommandInput("");
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="w-full bg-[#141417] border border-[#222227] rounded-[4px] shadow-[4px_4px_0px_#bf5af2] overflow-hidden text-xs font-mono">
      {/* Terminal Title Bar */}
      <div className="bg-[#0d0d10] px-4 py-2.5 border-b border-[#222227] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[1px] bg-[#ef4444]/80 border border-[#ef4444]" />
            <span className="w-2.5 h-2.5 rounded-[1px] bg-[#eab308]/80 border border-[#eab308]" />
            <span className="w-2.5 h-2.5 rounded-[1px] bg-[#22c55e]/80 border border-[#22c55e]" />
          </div>
          <span className="text-[#8a8a93] font-semibold text-[11px] ml-2 flex items-center gap-1.5">
            <TerminalIcon className="w-3 h-3 text-accent" />
            OMNIHOST_DAEMON_RUNTIME // PID: 4920 // eBPF_FILTER: ON
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            MESH_SYNC: OK
          </span>
          <span className="text-foreground-muted hidden sm:inline">127.0.0.1:9090</span>
        </div>
      </div>

      {/* Control Nodes Switcher */}
      <div className="grid grid-cols-3 border-b border-[#222227] bg-[#101013]">
        {(["minecraft", "palworld", "dayz"] as const).map((gameKey) => {
          const isSelected = activeServer === gameKey;
          const status = serverStatus[gameKey];
          return (
            <button
              key={gameKey}
              onClick={() => setActiveServer(gameKey)}
              className={`py-2 px-3 text-left border-r border-[#222227] last:border-r-0 transition-colors flex items-center justify-between ${
                isSelected
                  ? "bg-[#141417] text-foreground font-bold border-t-2 border-t-accent"
                  : "text-foreground-muted hover:bg-[#18181d] hover:text-foreground"
              }`}
            >
              <div className="truncate">
                <span className="uppercase text-[11px] block">{gameKey}</span>
                <span className="text-[10px] text-foreground-muted font-normal">
                  {gameKey === "minecraft" ? ":25565" : gameKey === "palworld" ? ":8211" : ":2302"}
                </span>
              </div>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-[2px] font-semibold ${
                  status === "RUNNING"
                    ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800/40"
                    : status === "STARTING"
                    ? "bg-amber-950/60 text-amber-400 border border-amber-800/40 animate-pulse"
                    : "bg-red-950/60 text-red-400 border border-red-800/40"
                }`}
              >
                {status}
              </span>
            </button>
          );
        })}
      </div>

      {/* Real-time Telemetry Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#222227] border-b border-[#222227]">
        <div className="bg-[#141417] p-3">
          <div className="flex items-center justify-between text-foreground-muted text-[10px] uppercase">
            <span className="flex items-center gap-1">
              <Cpu className="w-3 h-3 text-accent" /> CPU CORE AFFINITY
            </span>
            <span>{cpuUsage}%</span>
          </div>
          <div className="w-full bg-[#09090b] h-1.5 mt-2 rounded-[1px] overflow-hidden border border-[#222227]">
            <motion.div
              className="bg-accent h-full"
              style={{ width: `${Math.min(100, cpuUsage * 2.5)}%` }}
              transition={MOTION_TRANSITION}
            />
          </div>
        </div>

        <div className="bg-[#141417] p-3">
          <div className="flex items-center justify-between text-foreground-muted text-[10px] uppercase">
            <span className="flex items-center gap-1">
              <HardDrive className="w-3 h-3 text-cyan-400" /> HEAP GOVERNOR
            </span>
            <span>{ramUsage} GB</span>
          </div>
          <div className="w-full bg-[#09090b] h-1.5 mt-2 rounded-[1px] overflow-hidden border border-[#222227]">
            <div
              className="bg-cyan-400 h-full transition-all duration-300"
              style={{ width: `${(ramUsage / 16) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-[#141417] p-3">
          <div className="flex items-center justify-between text-foreground-muted text-[10px] uppercase">
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3 text-emerald-400" /> ENGINE TICK RATE
            </span>
            <span className="text-emerald-400">{tps} TPS</span>
          </div>
          <div className="text-[10px] text-foreground-muted mt-1.5 flex items-center justify-between">
            <span>PACKETS: {packetsPerSec}/s</span>
            <span className="text-accent font-semibold">0.0% LOSS</span>
          </div>
        </div>

        <div className="bg-[#141417] p-3">
          <div className="flex items-center justify-between text-foreground-muted text-[10px] uppercase">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400" /> NODE ACTION
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <button
              onClick={() => toggleServer(activeServer)}
              className={`hover-pop-btn text-[10px] font-bold px-2 py-1 rounded-[2px] flex items-center gap-1 ${
                serverStatus[activeServer] === "RUNNING"
                  ? "bg-red-900/40 text-red-300 border border-red-700/50 hover:bg-red-800/60"
                  : "bg-emerald-900/40 text-emerald-300 border border-emerald-700/50 hover:bg-emerald-800/60"
              }`}
            >
              {serverStatus[activeServer] === "RUNNING" ? (
                <>
                  <Square className="w-2.5 h-2.5 fill-current" /> STOP NODE
                </>
              ) : (
                <>
                  <Play className="w-2.5 h-2.5 fill-current" /> START NODE
                </>
              )}
            </button>
            <button
              onClick={() => {
                addLog("INFO", "SNAPSHOT", "Triggered automated hot snapshot.");
              }}
              className="text-[10px] bg-[#1e1e24] text-foreground border border-[#222227] hover:border-accent px-2 py-1 rounded-[2px] flex items-center gap-1"
            >
              <RefreshCw className="w-2.5 h-2.5" /> SNAPSHOT
            </button>
          </div>
        </div>
      </div>

      {/* Terminal Log Stream Window */}
      <div className="p-3.5 bg-[#09090b] h-48 overflow-y-auto space-y-1.5 select-text tech-grid-dense font-mono">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2 leading-relaxed text-[11px]">
            <span className="text-[#62626b] shrink-0 select-none">[{log.timestamp}]</span>
            <span
              className={`px-1 py-0.2 rounded-[1px] text-[10px] font-bold shrink-0 ${
                log.level === "SYS"
                  ? "bg-purple-950 text-accent border border-purple-800/40"
                  : log.level === "SUCCESS"
                  ? "bg-emerald-950 text-emerald-400 border border-emerald-800/40"
                  : log.level === "WARN"
                  ? "bg-amber-950 text-amber-400 border border-amber-800/40"
                  : "bg-[#1c1c22] text-foreground-muted border border-[#2d2d38]"
              }`}
            >
              {log.tag}
            </span>
            <span
              className={
                log.level === "SUCCESS"
                  ? "text-emerald-300"
                  : log.level === "WARN"
                  ? "text-amber-300"
                  : log.level === "SYS"
                  ? "text-accent"
                  : "text-[#d1d1d6]"
              }
            >
              {log.message}
            </span>
          </div>
        ))}
        <div ref={logEndRef} />
      </div>

      {/* Interactive Command Input Line */}
      <form
        onSubmit={handleCommandSubmit}
        className="border-t border-[#222227] bg-[#0d0d10] px-3.5 py-2 flex items-center gap-2"
      >
        <span className="text-accent font-bold">$ omni:</span>
        <input
          type="text"
          value={commandInput}
          onChange={(e) => setCommandInput(e.target.value)}
          placeholder="Type command (e.g. 'status', 'snapshot', 'gc-clean', 'help')..."
          className="flex-1 bg-transparent text-foreground placeholder:text-[#52525c] focus:outline-none text-[11px] font-mono"
        />
        <button
          type="submit"
          className="hover-pop-btn bg-[#1a1a20] hover:bg-accent hover:text-[#09090b] text-foreground border border-[#222227] px-2.5 py-0.5 rounded-[2px] text-[10px] font-semibold transition-colors"
        >
          EXEC
        </button>
      </form>
    </div>
  );
};
