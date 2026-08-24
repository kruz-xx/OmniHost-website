"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Download, ShieldCheck, Terminal, HardDrive } from "lucide-react";
import confetti from "canvas-confetti";
import { DownloadSection } from "@/components/DownloadSection";
import { NotificationToast, ToastMessage } from "@/components/NotificationToast";
import { CURRENT_VERSION } from "@/lib/constants";
import { useCursor } from "@/context/CursorContext";

export default function DownloadsPage() {
  const { cursorProps } = useCursor();
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((type: ToastMessage["type"], title: string, description?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const handleCopySnippet = useCallback(
    (text: string, label: string) => {
      navigator.clipboard.writeText(text);
      addToast("success", `${label.toUpperCase()} COPIED`, "Added to system clipboard buffer");
    },
    [addToast]
  );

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
        `DISPATCHING ${osName.toUpperCase()} RELEASE`,
        `OmniHost-${CURRENT_VERSION} verified binary package dispatched.`
      );
    },
    [addToast]
  );

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f4f7] selection:bg-[#bf5af2] selection:text-[#060608]">
      <NotificationToast toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />

      {/* Page Header Banner */}
      <div className="border-b border-[#22222a] bg-[#09090d] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 tech-grid-dense opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-2 font-mono text-xs text-[#bf5af2] mb-3">
            <Link href="/" {...cursorProps()} className="hover:underline flex items-center gap-1 text-foreground-muted hover:text-foreground">
              <ArrowLeft className="w-3 h-3" /> HOME
            </Link>
            <span className="text-[#62626b]">/</span>
            <span>DISTRIBUTIONS_&_CLI</span>
          </div>
          <h1 className="font-mono font-black text-3xl sm:text-5xl text-foreground uppercase tracking-tight">
            Install OmniHost Daemon & CLI
          </h1>
          <p className="text-[#8a8a93] font-sans text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
            Download cryptographic release binaries for Windows, Linux, and macOS, or install directly using your native package manager.
          </p>
        </div>
      </div>

      {/* Main Download Section Component */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <DownloadSection
          onTriggerDownload={handleTriggerDownload}
          onCopySnippet={handleCopySnippet}
        />
      </motion.div>
    </div>
  );
}
