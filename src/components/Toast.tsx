"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { ToastMessage } from "@/lib/types";

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-5 left-4 z-[80] flex flex-col gap-2 sm:right-auto sm:left-5"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="pointer-events-auto glass-modal flex max-w-sm items-start gap-3 rounded-[16px] px-4 py-3.5"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-burnt-rust"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-label text-[13.5px] font-semibold text-deep-navy">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-0.5 font-body text-[12.5px] leading-snug text-light-on-surface-variant">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-light-outline transition-colors hover:bg-deep-navy/5 hover:text-deep-navy cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
