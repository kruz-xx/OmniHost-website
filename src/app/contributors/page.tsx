"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Users, GitBranch, GitCommit } from "lucide-react";
import { Contributors } from "@/components/Contributors";
import { NotificationToast, ToastMessage } from "@/components/NotificationToast";
import { useCursor } from "@/context/CursorContext";

export default function ContributorsPage() {
  const { cursorProps } = useCursor();
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((type: ToastMessage["type"], title: string, description?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const handleCopySnippet = useCallback(
    (text: string, label: string) => {
      navigator.clipboard.writeText(text);
      addToast("success", `${label.toUpperCase()} COPIED`, "Buffered to clipboard");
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
          <div className="flex items-center gap-2 font-mono text-xs text-[#00ff9d] mb-3">
            <Link href="/" {...cursorProps()} className="hover:underline flex items-center gap-1 text-foreground-muted hover:text-foreground">
              <ArrowLeft className="w-3 h-3" /> HOME
            </Link>
            <span className="text-[#62626b]">/</span>
            <span>CORE_ARCHITECTS</span>
          </div>
          <h1 className="font-mono font-black text-3xl sm:text-5xl text-foreground uppercase tracking-tight">
            Maintainers & Open-Source RFCs
          </h1>
          <p className="text-[#8a8a93] font-sans text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
            OmniHost is an open-source engine maintained by distributed systems researchers, kernel hackers, and high-performance game infrastructure engineers.
          </p>
        </div>
      </div>

      {/* Main Contributors Component */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Contributors onCopySnippet={handleCopySnippet} />
      </motion.div>
    </div>
  );
}
