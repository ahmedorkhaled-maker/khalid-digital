"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, X } from "lucide-react";
import { AGENCY_CONTACT } from "@/lib/data";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-deep-navy/25 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-modal w-full max-w-lg rounded-[20px] p-6 lg:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-deep-navy/10 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-rust-tint text-burnt-rust">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3
                    id="privacy-modal-title"
                    className="type-headline-md text-deep-navy"
                  >
                    Privacy Policy
                  </h3>
                  <p className="font-label text-[11px] text-light-on-surface-variant">
                    Effective Date: January 2026
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close privacy policy"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-deep-navy/10 bg-white/80 text-deep-navy hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3 type-body-md text-light-on-surface-variant">
              <p>
                This database-free preview of Khalid Digital Marketing
                Agency&apos;s platform stores Custom Board cards, comments, and
                submitted quote leads strictly inside your browser&apos;s{" "}
                <code className="rounded bg-light-surface-container px-1.5 py-0.5 text-[12px] text-deep-navy">
                  localStorage
                </code>
                .
              </p>
              <p>
                No personal contact details are transmitted to external servers
                in this version. When connected to Supabase or Firebase in
                production, quote inquiries will be encrypted in transit and
                used exclusively to respond to your project request.
              </p>
              <p>
                For privacy inquiries, contact our team in Ceerigaabo at{" "}
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="font-semibold text-burnt-rust hover:underline"
                >
                  {AGENCY_CONTACT.email}
                </a>
                .
              </p>
            </div>

            <div className="mt-6 flex justify-end border-t border-deep-navy/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-deep-navy px-6 py-2.5 font-label text-[13px] font-semibold text-white hover:bg-deep-navy/90 cursor-pointer"
              >
                Understood
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
