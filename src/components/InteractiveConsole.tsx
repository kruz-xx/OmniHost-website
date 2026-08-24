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
  Server,
} from "lucide-react";
import { POP_IN_VARIANTS, POP_IN_STAGGER_CONTAINER } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface LogLine {
  id: string;
  timestamp: string;
  level: "INFO" | "WARN" | "SYS" | "SUCCESS";
  tag: string;
  message: string;
}

interface ServerCardData {
  id: "minecraft" | "palworld" | "dayz";
  name: string;
  engine: string;
  port: string;
  status: "RUNNING" | "STOPPED" | "STARTING";
  cpu: number;
  heapUsed: number;
  heapMax: number;
  tps: string;
  players: string;
}

export const InteractiveConsole: React.FC = () => {
  const { cursorProps } = useCursor();

  const [servers, setServers] = useState<ServerCardData[]>([
    {
      id: "minecraft",
      name: "Minecraft Valkyrie SMP",
      engine: "PaperMC 1.21.4",
      port: ":25565",
      status: "RUNNING",
      cpu: 2.4,
      heapUsed: 3.8,
      heapMax: 16,
      tps: "20.0 TPS (100%)",
      players: "38/100",
    },
    {
      id: "palworld",
      name: "Palworld Survival Node",
      engine: "Unreal Engine 5",
      port: ":8211",
      status: "RUNNING",
      cpu: 6.1,
      heapUsed: 7.2,
      heapMax: 32,
      tps: "60.0 FPS",
      players: "24/32",
    },
    {
      id: "dayz",
      name: "DayZ Chernarus Hardcore",
      engine: "Enfusion Engine",
      port: ":2302",
      status: "RUNNING",
      cpu: 4.8,
      heapUsed: 5.1,
      heapMax: 16,
      tps: "60.0 Hz",
      players: "52/60",
    },
  ]);

  const [commandInput, setCommandInput] = useState("");
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: "1",
      timestamp: "18:42:01.102",
      level: "SYS",
      tag: "DAEMON",
      message: "omnihostd v2.4.8 initialized on /var/run/omnihost.sock [cgroups-v2: isolated]",
    },
    {
      id: "2",
      timestamp: "18:42:01.189",
      level: "INFO",
      tag: "eBPF",
      message: "Hooked XDP bypass filter on eth0: sub-5ms low-latency mesh active",
    },
    {
      id: "3",
      timestamp: "18:42:02.404",
      level: "SUCCESS",
      tag: "TUNNEL",
      message: "Mesh node connected: valkyrie.omni.sh -> 127.0.0.1:25565 [RTT 2.1ms]",
    },
    {
      id: "4",
      timestamp: "18:42:03.011",
      level: "INFO",
      tag: "GOVERNOR",
      message: "Dynamic heap governor allocated 8192MB with G1GC threads pinned to Cores 4-7",
    },
    {
      id: "5",
      timestamp: "18:42:04.582",
      level: "SUCCESS",
      tag: "ZFS",
      message: "Atomic snapshot 'snap-live-state' committed (1.12s, delta 14MB)",
    },
  ]);

  const logEndRef = useRef<HTMLDivElement>(null);

  // Subtle live metrics oscillation for realistic telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setServers((prev) =>
        prev.map((server) => {
          if (server.status !== "RUNNING") return server;
          const cpuJitter = (Math.random() - 0.48) * 0.4;
          const newCpu = Math.max(1.2, Math.min(18.5, +(server.cpu + cpuJitter).toFixed(1)));
          return {
            ...server,
            cpu: newCpu,
          };
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Periodic scrolling log generator
  useEffect(() => {
    const logInterval = setInterval(() => {
      const messages = [
        { tag: "eBPF", level: "INFO" as const, text: "Forwarded 1,420 UDP packets [0 drops, jitter < 0.2ms]" },
        { tag: "GOVERNOR", level: "SUCCESS" as const, text: "Heap memory compacted: reclaimed 384MB dirty pages" },
        { tag: "TUNNEL", level: "INFO" as const, text: "Zero-config wireguard peer re-keyed: cipher chacha20-poly1305" },
        { tag: "DAEMON", level: "SYS" as const, text: "Healthcheck ACK from 3/3 container sandboxes" },
      ];
      const pick = messages[Math.floor(Math.random() * messages.length)];
      const now = new Date();
      const timeStr = `${now.toTimeString().split(" ")[0]}.${String(now.getMilliseconds()).padStart(3, "0")}`;

      setLogs((prev) => [
        ...prev.slice(-30),
        {
          id: Math.random().toString(36).substring(2, 9),
          timestamp: timeStr,
          level: pick.level,
          tag: pick.tag,
          message: pick.text,
        },
      ]);
    }, 4200);

    return () => clearInterval(logInterval);
  }, []);

  const toggleServer = (id: "minecraft" | "palworld" | "dayz") => {
    setServers((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextStatus = s.status === "RUNNING" ? "STOPPED" : "RUNNING";
          return { ...s, status: nextStatus };
        }
        return s;
      })
    );

    const now = new Date();
    const timeStr = `${now.toTimeString().split(" ")[0]}.${String(now.getMilliseconds()).padStart(3, "0")}`;
    const serverObj = servers.find((s) => s.id === id);
    const isStopping = serverObj?.status === "RUNNING";

    setLogs((prev) => [
      ...prev.slice(-30),
      {
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        level: isStopping ? "WARN" : "SUCCESS",
        tag: "ENGINE",
        message: isStopping
          ? `SIGTERM dispatched for ${id.toUpperCase()} dedicated daemon.`
          : `Spawned isolated container for ${id.toUpperCase()} (port bound).`,
      },
    ]);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;

    const cmd = commandInput.trim();
    const now = new Date();
    const timeStr = `${now.toTimeString().split(" ")[0]}.${String(now.getMilliseconds()).padStart(3, "0")}`;

    const newLogs: LogLine[] = [
      ...logs,
      {
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        level: "INFO",
        tag: "CLI",
        message: `$ ${cmd}`,
      },
    ];

    if (cmd === "help") {
      newLogs.push({
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        level: "SYS",
        tag: "HELP",
        message: "Available: status, snapshot, gc-clean, restart, ping, clear",
      });
    } else if (cmd === "clear") {
      setLogs([]);
      setCommandInput("");
      return;
    } else if (cmd === "status") {
      newLogs.push({
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        level: "SUCCESS",
        tag: "STATUS",
        message: "3/3 Nodes RUNNING | 0.05% Daemon CPU | eBPF fastpath active",
      });
    } else if (cmd.startsWith("snapshot")) {
      newLogs.push({
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        level: "SUCCESS",
        tag: "ZFS",
        message: "Atomic ZFS snapshot created in 1.04s (delta 12MB).",
      });
    } else {
      newLogs.push({
        id: Math.random().toString(36).substring(2, 9),
        timestamp: timeStr,
        level: "WARN",
        tag: "RPC",
        message: `Command '${cmd}' dispatched to OmniHost supervisor.`,
      });
    }

    setLogs(newLogs.slice(-30));
    setCommandInput("");
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <motion.div
      variants={POP_IN_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="w-full bg-[#0d0d10] border border-[#222227] rounded-[4px] shadow-[4px_4px_0px_#bf5af2] overflow-hidden text-xs font-mono select-none"
    >
      {/* MacOS-Style Terminal Window Title Bar */}
      <div className="bg-[#141417] px-4 py-3 border-b border-[#222227] flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* MacOS Window Control Buttons (Red, Yellow, Green dots) */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] inline-block" />
          </div>
          <span className="text-[#a1a1aa] font-semibold text-[11px] ml-1 flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-accent" />
            omnihost-daemon --live-cockpit
          </span>
        </div>

        <div className="flex items-center gap-2 text-[11px]">
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            LIVE
          </span>
          <span className="text-[#62626b] hidden sm:inline">// PID: 4920</span>
        </div>
      </div>

      {/* Main Terminal Body: 3 Server Status Cards */}
      <div className="p-4 bg-[#0d0d10] border-b border-[#222227] space-y-3">
        <div className="flex items-center justify-between text-[11px] text-foreground-muted mb-1 px-1">
          <span className="text-accent font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5" />
            ACTIVE SERVER NODES (3)
          </span>
          <span className="text-[10px] text-[#8a8a93]">CGROUPS v2 ISOLATED</span>
        </div>

        <motion.div
          variants={POP_IN_STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-2.5"
        >
          {servers.map((server) => {
            const isRunning = server.status === "RUNNING";
            const heapPercent = (server.heapUsed / server.heapMax) * 100;

            return (
              <motion.div
                key={server.id}
                variants={POP_IN_VARIANTS}
                className="bg-[#141417] border border-[#222227] hover:border-accent/60 rounded-[3px] p-3 transition-colors duration-200"
              >
                {/* Header Row: Server Name, Port, and RUNNING Badge */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span className="font-bold text-foreground text-xs truncate">
                      {server.name}
                    </span>
                    <span className="text-[10px] text-[#62626b] hidden sm:inline">
                      ({server.engine})
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 bg-[#09090b] border border-[#222227] text-accent rounded-[1px] font-mono">
                      {server.port}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Neon Green RUNNING Badge */}
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-[2px] tracking-wider uppercase flex items-center gap-1.5 ${
                        isRunning
                          ? "bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 shadow-[0_0_8px_rgba(34,197,94,0.2)]"
                          : "bg-red-950/80 text-red-400 border border-red-500/40"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isRunning ? "bg-emerald-400 animate-pulse" : "bg-red-400"
                        }`}
                      />
                      {server.status}
                    </span>

                    <button
                      onClick={() => toggleServer(server.id)}
                      {...cursorProps()}
                      className="p-1 bg-[#09090b] border border-[#222227] hover:border-accent text-foreground-muted hover:text-foreground rounded-[2px]"
                      title={isRunning ? "Stop Node" : "Start Node"}
                    >
                      {isRunning ? (
                        <Square className="w-2.5 h-2.5 fill-current text-red-400" />
                      ) : (
                        <Play className="w-2.5 h-2.5 fill-current text-emerald-400" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Progress Bars: CPU & Heap Usage */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[10px] text-foreground-muted font-mono">
                  {/* CPU Usage Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="flex items-center gap-1">
                        <Cpu className="w-3 h-3 text-accent" /> CPU: {server.cpu}%
                      </span>
                      <span className="text-[#a1a1aa]">{server.tps}</span>
                    </div>
                    <div className="w-full bg-[#09090b] h-1.5 rounded-[1px] overflow-hidden border border-[#222227]">
                      <div
                        className="bg-accent h-full transition-all duration-500"
                        style={{ width: `${Math.min(100, server.cpu * 4.5)}%` }}
                      />
                    </div>
                  </div>

                  {/* Heap Usage Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="flex items-center gap-1">
                        <HardDrive className="w-3 h-3 text-cyan-400" /> HEAP: {server.heapUsed} / {server.heapMax} GB
                      </span>
                      <span className="text-[#a1a1aa]">{server.players} PLAYERS</span>
                    </div>
                    <div className="w-full bg-[#09090b] h-1.5 rounded-[1px] overflow-hidden border border-[#222227]">
                      <div
                        className="bg-cyan-400 h-full transition-all duration-500"
                        style={{ width: `${heapPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Realistic Scrolling Console Log Feed */}
      <div className="p-3 bg-[#09090b] h-40 overflow-y-auto space-y-1 select-text tech-grid-dense font-mono border-b border-[#222227]">
        <div className="text-[10px] text-[#62626b] pb-1 border-b border-[#1c1c22] flex items-center justify-between select-none">
          <span>// REAL-TIME KERNEL & SOCKET LOG STREAM</span>
          <span className="text-emerald-400">eBPF XDP: ACTIVE</span>
        </div>

        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2 leading-tight text-[10.5px]">
            <span className="text-[#52525c] shrink-0 select-none">[{log.timestamp}]</span>
            <span
              className={`px-1 py-0.2 rounded-[1px] text-[9.5px] font-bold shrink-0 ${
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
                  ? "text-[#d8b4fe]"
                  : "text-[#d1d1d6]"
              }
            >
              {log.message}
            </span>
          </div>
        ))}
        <div ref={logEndRef} />
      </div>

      {/* Interactive CLI Prompt Line */}
      <form
        onSubmit={handleCommandSubmit}
        className="bg-[#141417] px-3.5 py-2 flex items-center gap-2"
      >
        <span className="text-accent font-bold">$ omni:</span>
        <input
          type="text"
          value={commandInput}
          onChange={(e) => setCommandInput(e.target.value)}
          placeholder="Type command ('status', 'snapshot', 'help')..."
          className="flex-1 bg-transparent text-foreground placeholder:text-[#52525c] focus:outline-none text-[11px] font-mono"
        />
        <button
          type="submit"
          {...cursorProps()}
          className="hover-pop-btn bg-[#1e1e24] hover:bg-accent hover:text-[#09090b] text-foreground border border-[#222227] px-2.5 py-0.5 rounded-[2px] text-[10px] font-semibold transition-colors"
        >
          EXEC
        </button>
      </form>
    </motion.div>
  );
};
