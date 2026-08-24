"use client";

import React, { useState, useCallback } from "react";
import confetti from "canvas-confetti";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { GamesGrid } from "@/components/GamesGrid";
import { EngineFeatures } from "@/components/EngineFeatures";
import { TelemetryHud } from "@/components/TelemetryHud";
import { DownloadSection } from "@/components/DownloadSection";
import { Contributors } from "@/components/Contributors";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { NotificationToast, ToastMessage } from "@/components/NotificationToast";
import { GITHUB_REPO_URL, CURRENT_VERSION } from "@/lib/constants";

export default function Home() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hasCopiedGithub, setHasCopiedGithub] = useState(false);

  const addToast = useCallback((type: ToastMessage["type"], title: string, description?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev.slice(-3), { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCopyGithub = useCallback(() => {
    navigator.clipboard.writeText(GITHUB_REPO_URL);
    setHasCopiedGithub(true);
    addToast("terminal", "GITHUB REPOSITORY COPIED", GITHUB_REPO_URL);
    setTimeout(() => setHasCopiedGithub(false), 2500);
  }, [addToast]);

  const handleCopySnippet = useCallback(
    (text: string, label: string) => {
      navigator.clipboard.writeText(text);
      addToast("success", `${label.toUpperCase()} COPIED`, "Added to system clipboard buffer");
    },
    [addToast]
  );

  const handleTriggerDownload = useCallback(
    (osName: string) => {
      // Trigger subtle particle burst for visual feedback
      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#bf5af2", "#f4f4f7", "#38bdf8"],
          disableForReducedMotion: true,
        });
      } catch (e) {
        // Fallback gracefully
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
    <main className="min-h-screen bg-[#09090b] text-[#f4f4f7] selection:bg-accent selection:text-[#09090b]">
      {/* Toast Notification Container */}
      <NotificationToast toasts={toasts} onDismiss={dismissToast} />

      {/* Top Fixed Navigation */}
      <Navbar onCopyGithub={handleCopyGithub} hasCopiedGithub={hasCopiedGithub} />

      {/* 01. Hero Banner with Interactive Daemon Cockpit */}
      <Hero
        onCopyGithub={handleCopyGithub}
        hasCopiedGithub={hasCopiedGithub}
        onTriggerDownload={handleTriggerDownload}
      />

      {/* 02. Steam-Inspired Dynamic Games Showcase */}
      <GamesGrid onCopySnippet={handleCopySnippet} />

      {/* 03. High-Utility Technical Features Inspector */}
      <EngineFeatures />

      {/* 04. Topology, eBPF Flow & Bare-Metal Benchmarks */}
      <TelemetryHud />

      {/* 05. Distribution Matrix & Package Managers */}
      <DownloadSection
        onTriggerDownload={handleTriggerDownload}
        onCopySnippet={handleCopySnippet}
      />

      {/* 06. Core Maintainers & Open Source RFC */}
      <Contributors onCopySnippet={handleCopySnippet} />

      {/* 07. Technical FAQ & GitHub Issue Tracker Bridge */}
      <FAQ onCopySnippet={handleCopySnippet} />

      {/* 08. Mechanical Industrial Footer */}
      <Footer onCopyGithub={handleCopyGithub} />
    </main>
  );
}
