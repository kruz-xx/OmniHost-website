"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Terminal, Info, X } from "lucide-react";
import { MOTION_TRANSITION } from "@/lib/motion";

export interface ToastMessage {
  id: string;
  type: "success" | "info" | "terminal";
  title: string;
  description?: string;
}

interface NotificationToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({
  toasts,
  onDismiss,
}) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-md w-full">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={MOTION_TRANSITION}
            className="pointer-events-auto bg-[#141417] border border-[#222227] border-l-4 border-l-accent p-3.5 shadow-[4px_4px_0px_#bf5af2] rounded-[4px] flex items-start justify-between gap-3 text-sm"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 text-accent">
                {toast.type === "success" && <CheckCircle2 className="w-4 h-4" />}
                {toast.type === "terminal" && <Terminal className="w-4 h-4" />}
                {toast.type === "info" && <Info className="w-4 h-4" />}
              </div>
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
                  {toast.title}
                </div>
                {toast.description && (
                  <div className="font-mono text-xs text-foreground-muted mt-0.5">
                    {toast.description}
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="text-foreground-muted hover:text-foreground p-1 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
