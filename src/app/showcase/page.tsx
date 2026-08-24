"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Server, ArrowLeft, Terminal, Shield, Zap, Sparkles } from "lucide-react";
import { GamesGrid } from "@/components/GamesGrid";
import { NotificationToast, ToastMessage } from "@/components/NotificationToast";
import { useCursor } from "@/context/CursorContext";

export default function ShowcasePage() {
  const { cursorProps } = useCursor();
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: ToastMessage["type"], title: string, description?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const handleCopySnippet = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    addToast("success", `${label.toUpperCase()} COPIED`, "Buffered to system clipboard");
  };

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f4f7] selection:bg-[#bf5af2] selection:text-[#060608]">
      <NotificationToast toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />

      {/* Page Header Banner */}
      <div className="border-b border-[#22222a] bg-[#09090d] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 tech-grid-dense opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00ff9d] mb-3">
            <Link href="/" {...cursorProps()} className="hover:underline flex items-center gap-1 text-foreground-muted hover:text-foreground">
              <ArrowLeft className="w-3 h-3" /> HOME
            </Link>
            <span className="text-[#62626b]">/</span>
            <span>SHOWCASE_CATALOG</span>
          </div>
          <h1 className="font-mono font-black text-3xl sm:text-5xl text-foreground uppercase tracking-tight">
            Supported Game Engines & Daemons
          </h1>
          <p className="text-[#8a8a93] font-sans text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
            Pre-compiled kernel isolation profiles, zero-overhead eBPF packet dispatchers, and automated memory governors fine-tuned for high tick-rate stability.
          </p>
        </div>
      </div>

      {/* Main Interactive Games Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GamesGrid onCopySnippet={handleCopySnippet} />
      </motion.div>
    </div>
  );
}
