"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  Bug,
  Lightbulb,
  MessageSquare,
  ExternalLink,
  Terminal,
  Copy,
  Check,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { FAQ_DATA, GITHUB_ISSUES_URL, DISCORD_URL } from "@/lib/constants";
import { SpotlightCard } from "./SpotlightCard";
import { MOTION_TRANSITION, POP_IN_VARIANTS, POP_IN_STAGGER_CONTAINER } from "@/lib/motion";
import { useCursor } from "@/context/CursorContext";

interface FAQProps {
  onCopySnippet: (text: string, label: string) => void;
}

export const FAQ: React.FC<FAQProps> = ({ onCopySnippet }) => {
  const { cursorProps } = useCursor();
  const [openIds, setOpenIds] = useState<string[]>(["faq-1"]);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const categories = ["ALL", "Networking", "Performance", "Architecture", "Mods & Config"];

  const filteredFaqs = FAQ_DATA.filter((item) => {
    if (activeCategory === "ALL") return true;
    return item.category === activeCategory;
  });

  const diagCmd = "omni diag export --bundle --redact-secrets > omni-diag-report.tar.gz";

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-[#222227] bg-[#09090b] relative">
      <motion.div
        variants={POP_IN_STAGGER_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={POP_IN_VARIANTS} className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-accent mb-3 px-3 py-1 bg-[#141417] border border-[#222227] rounded-[2px] shadow-[2px_2px_0px_#bf5af2]">
            <span className="w-1.5 h-1.5 bg-accent" />
            <span>KNOWLEDGE BASE & SUPPORT</span>
            <span className="text-[#62626b]">// 05_FAQ</span>
          </div>
          <h2 className="font-mono font-black text-3xl sm:text-4xl text-[#f4f4f7] tracking-tight uppercase">
            Frequently Asked Questions
          </h2>
          <p className="text-[#8a8a93] font-sans text-base mt-2">
            Technical clarification on networking protocols, kernel sandboxing, memory governance, and deployment.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div variants={POP_IN_VARIANTS} className="flex flex-wrap justify-center gap-2 mb-10 font-mono text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              {...cursorProps()}
              className={`px-3 py-1.5 rounded-[2px] border transition-colors ${
                activeCategory === cat
                  ? "bg-accent text-[#09090b] font-bold border-accent shadow-[2px_2px_0px_#f4f4f7]"
                  : "bg-[#141417] border-[#222227] text-foreground-muted hover:text-foreground"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </motion.div>

        {/* FAQ Accordion List */}
        <motion.div variants={POP_IN_STAGGER_CONTAINER} className="space-y-3 mb-16">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <motion.div
                key={faq.id}
                variants={POP_IN_VARIANTS}
                className="bg-[#141417] border border-[#222227] rounded-[4px] overflow-hidden transition-colors hover:border-[#35353d]"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-mono select-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] px-2 py-0.5 bg-[#09090b] border border-[#222227] text-accent font-bold rounded-[2px]">
                      {faq.category.toUpperCase()}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-foreground">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={MOTION_TRANSITION}
                    className="p-1 rounded-[2px] bg-[#09090b] border border-[#222227] text-foreground-muted shrink-0"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={MOTION_TRANSITION}
                      className="border-t border-[#222227] bg-[#0d0d10] px-5 py-4"
                    >
                      <p className="text-[#8a8a93] font-sans text-sm leading-relaxed mb-3">
                        {faq.answer}
                      </p>

                      {faq.codeSnippet && (
                        <div className="mt-3 bg-[#09090b] p-3 rounded-[2px] border border-[#222227] font-mono text-xs text-[#a1a1aa] relative">
                          <pre className="select-all overflow-x-auto text-[11px] leading-relaxed">
                            <code>{faq.codeSnippet}</code>
                          </pre>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Prominent Stylized Terminal Block Directing Users to GitHub Repo Issue Tracker */}
        <motion.div variants={POP_IN_VARIANTS}>
          <SpotlightCard showReticles className="p-8 border-[#222227] bg-[#141417] shadow-[4px_4px_0px_#bf5af2]">
            <div className="flex items-center gap-2 text-xs font-mono text-accent font-bold mb-2">
              <Terminal className="w-4 h-4" />
              <span>COMMUNITY DISPATCH & ISSUE TRACKER</span>
            </div>

            <h3 className="font-mono font-black text-2xl text-foreground uppercase tracking-tight mb-2">
              Need Support or Found a Kernel Glitch?
            </h3>
            <p className="text-[#8a8a93] font-sans text-sm leading-relaxed mb-6">
              Our engineering team tracks all bugs, RFC performance enhancements, and hardware inquiries directly on GitHub. Export your diagnostic bundle and open a ticket.
            </p>

            {/* Quick Action Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 font-mono text-xs">
              <a
                href={`${GITHUB_ISSUES_URL}/new?template=bug_report.md`}
                target="_blank"
                rel="noreferrer"
                {...cursorProps()}
                className="hover-pop-btn p-3.5 bg-[#09090b] border border-[#222227] hover:border-red-500/60 rounded-[2px] flex items-center gap-2.5 text-foreground group"
              >
                <Bug className="w-4 h-4 text-red-400 group-hover:scale-110 transition-transform" />
                <div className="text-left truncate">
                  <div className="font-bold">BUG REPORT</div>
                  <div className="text-[10px] text-foreground-muted">GitHub Issue Tracker</div>
                </div>
              </a>

              <a
                href={`${GITHUB_ISSUES_URL}/new?template=feature_request.md`}
                target="_blank"
                rel="noreferrer"
                {...cursorProps()}
                className="hover-pop-btn p-3.5 bg-[#09090b] border border-[#222227] hover:border-accent/60 rounded-[2px] flex items-center gap-2.5 text-foreground group"
              >
                <Lightbulb className="w-4 h-4 text-accent group-hover:scale-110 transition-transform" />
                <div className="text-left truncate">
                  <div className="font-bold">REQUEST FEATURE</div>
                  <div className="text-[10px] text-foreground-muted">RFC Submissions</div>
                </div>
              </a>

              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                {...cursorProps()}
                className="hover-pop-btn p-3.5 bg-[#09090b] border border-[#222227] hover:border-cyan-400/60 rounded-[2px] flex items-center gap-2.5 text-foreground group"
              >
                <MessageSquare className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <div className="text-left truncate">
                  <div className="font-bold">DISCORD BRIDGE</div>
                  <div className="text-[10px] text-foreground-muted">Live Engineering Chat</div>
                </div>
              </a>
            </div>

            {/* Diagnostic Bundle Command */}
            <div className="bg-[#09090b] p-3.5 rounded-[2px] border border-[#222227] font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-foreground-muted truncate">
                <span className="text-accent font-bold">$</span>
                <span className="text-[#d1d1d6] text-[11px] truncate select-all">{diagCmd}</span>
              </div>
              <button
                onClick={() => onCopySnippet(diagCmd, "Diagnostic Export Command")}
                className="hover-pop-btn self-start sm:self-auto bg-[#141417] hover:bg-accent hover:text-[#09090b] text-foreground border border-[#222227] px-3 py-1 rounded-[2px] text-[11px] font-semibold flex items-center gap-1.5 shrink-0"
              >
                <Copy className="w-3 h-3" />
                <span>COPY DIAGNOSTIC CMD</span>
              </button>
            </div>
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </section>
  );
};
