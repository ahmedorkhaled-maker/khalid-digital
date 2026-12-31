"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ClipboardList, Kanban, Trash2, X } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/data";
import { QuoteLead, QuoteStatus } from "@/lib/types";

interface QuoteModalProps {
  open: boolean;
  initialService?: string;
  leads: QuoteLead[];
  onClose: () => void;
  onSubmitLead: (lead: {
    name: string;
    phone: string;
    email: string;
    selectedService: string;
    notes?: string;
  }) => void;
  onUpdateLeadStatus: (leadId: string, status: QuoteStatus) => void;
  onDeleteLead: (leadId: string) => void;
  onSendToBoard: (service: string) => void;
}

const STATUS_STYLES: Record<QuoteStatus, string> = {
  new: "bg-rust-tint text-burnt-rust",
  contacted: "bg-navy-tint text-deep-navy",
  converted: "bg-success/15 text-success",
};

function QuoteModalInner({
  initialService,
  leads,
  onClose,
  onSubmitLead,
  onUpdateLeadStatus,
  onDeleteLead,
  onSendToBoard,
}: Omit<QuoteModalProps, "open">) {
  const [tab, setTab] = useState<"form" | "leads">("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedService, setSelectedService] = useState(
    initialService || SERVICE_OPTIONS[0]
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    onSubmitLead({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      selectedService,
      notes: notes.trim() || undefined,
    });
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setSubmitted(true);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 8 }}
      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="glass-modal w-full max-w-xl max-h-[90vh] flex flex-col rounded-[20px] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-deep-navy/10 px-6 py-5">
        <div>
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-rust">
            Khalid Digital — Ceerigaabo
          </span>
          <h3
            id="quote-modal-title"
            className="type-headline-md text-deep-navy mt-0.5"
          >
            Request a Free Quote
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-deep-navy/10 bg-white/80 text-deep-navy transition-colors hover:bg-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

            {/* Subtle Tabs: Form vs Saved Leads */}
            <div className="px-6 pt-4">
              <div className="inline-flex items-center gap-1 rounded-full border border-deep-navy/10 bg-light-surface-container-low/80 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setTab("form");
                    setSubmitted(false);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-label text-[12px] font-semibold transition-all cursor-pointer ${
                    tab === "form"
                      ? "bg-deep-navy text-white shadow-xs"
                      : "text-light-on-surface-variant hover:text-deep-navy"
                  }`}
                >
                  Quote Form
                </button>
                <button
                  type="button"
                  onClick={() => setTab("leads")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-label text-[12px] font-semibold transition-all cursor-pointer ${
                    tab === "leads"
                      ? "bg-deep-navy text-white shadow-xs"
                      : "text-light-on-surface-variant hover:text-deep-navy"
                  }`}
                >
                  <ClipboardList className="h-3.5 w-3.5" />
                  Saved Leads ({leads.length})
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {tab === "form" ? (
                submitted ? (
                  <div className="flex flex-col items-center text-center py-6 gap-4">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-rust-tint text-burnt-rust">
                      <CheckCircle2 className="h-8 w-8" />
                    </span>
                    <div>
                      <h4 className="type-headline-md text-deep-navy">
                        Quote Request Saved
                      </h4>
                      <p className="type-body-md text-light-on-surface-variant mt-1 max-w-sm">
                        Stored locally in your browser (ready for Supabase sync).
                        Our Ceerigaabo team will reach out via WhatsApp or Email.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                      <button
                        type="button"
                        onClick={() => setTab("leads")}
                        className="rounded-full border border-deep-navy/15 bg-white/85 px-5 py-2.5 font-label text-[13px] font-semibold text-deep-navy hover:bg-white cursor-pointer"
                      >
                        View Saved Leads
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full bg-burnt-rust px-6 py-2.5 font-label text-[13px] font-semibold uppercase tracking-[0.05em] text-white hover:bg-rust-hover cursor-pointer"
                      >
                        Back to Dashboard
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
                      >
                        Selected Service *
                      </label>
                      <select
                        id="quote-service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-4 py-2.5 font-body text-[14px] text-deep-navy focus:border-burnt-rust focus:outline-none focus:ring-2 focus:ring-burnt-rust/20"
                      >
                        {SERVICE_OPTIONS.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ahmed Mohamed"
                          className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-4 py-2.5 font-body text-[14px] text-deep-navy placeholder:text-light-outline focus:border-burnt-rust focus:outline-none focus:ring-2 focus:ring-burnt-rust/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+252 907 ..."
                          className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-4 py-2.5 font-body text-[14px] text-deep-navy placeholder:text-light-outline focus:border-burnt-rust focus:outline-none focus:ring-2 focus:ring-burnt-rust/20 tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.so"
                        className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-4 py-2.5 font-body text-[14px] text-deep-navy placeholder:text-light-outline focus:border-burnt-rust focus:outline-none focus:ring-2 focus:ring-burnt-rust/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-notes"
                        className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
                      >
                        Project Goals (Optional)
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us about your launch timeline, budget, or target regions..."
                        className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-4 py-2.5 font-body text-[14px] text-deep-navy placeholder:text-light-outline focus:border-burnt-rust focus:outline-none focus:ring-2 focus:ring-burnt-rust/20 resize-none"
                      />
                    </div>

                    <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-deep-navy/10">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSendToBoard(selectedService);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-deep-navy/15 bg-white/80 px-4 py-2.5 font-label text-[12.5px] font-semibold text-deep-navy transition-colors hover:bg-white cursor-pointer"
                      >
                        <Kanban className="h-3.5 w-3.5 text-burnt-rust" />
                        Add Brief to Board
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-full bg-burnt-rust px-6 py-2.5 font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-white shadow-sm transition-colors hover:bg-rust-hover cursor-pointer"
                      >
                        Submit Quote Request
                      </button>
                    </div>
                  </form>
                )
              ) : (
                <div className="flex flex-col gap-3">
                  {leads.length === 0 ? (
                    <div className="rounded-[16px] border border-dashed border-deep-navy/15 bg-white/50 p-8 text-center">
                      <p className="type-title-md text-deep-navy">
                        No quote leads yet
                      </p>
                      <p className="type-body-md text-light-on-surface-variant mt-1">
                        Submitted quote requests are saved here in localStorage
                        and ready for Supabase/Firebase integration.
                      </p>
                    </div>
                  ) : (
                    leads.map((lead) => (
                      <div
                        key={lead.id}
                        className="rounded-[16px] border border-deep-navy/10 bg-white/85 p-4 flex flex-col gap-2.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="type-title-md text-deep-navy">
                              {lead.name}
                            </h4>
                            <p className="font-body text-[12.5px] text-light-on-surface-variant tabular-nums">
                              {lead.phone} · {lead.email}
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-label text-[11px] font-semibold capitalize ${
                              STATUS_STYLES[lead.status]
                            }`}
                          >
                            {lead.status}
                          </span>
                        </div>

                        <p className="font-label text-[12px] font-semibold text-burnt-rust">
                          {lead.selectedService}
                        </p>

                        {lead.notes && (
                          <p className="font-body text-[12.5px] text-deep-navy/80">
                            {lead.notes}
                          </p>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-deep-navy/8">
                          <div className="flex items-center gap-1.5">
                            {(["new", "contacted", "converted"] as QuoteStatus[]).map(
                              (st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => onUpdateLeadStatus(lead.id, st)}
                                  className={`rounded-full px-2.5 py-1 font-label text-[11px] font-semibold capitalize transition-colors cursor-pointer ${
                                    lead.status === st
                                      ? "bg-deep-navy text-white"
                                      : "bg-light-surface-container-low text-light-on-surface-variant hover:text-deep-navy"
                                  }`}
                                >
                                  {st}
                                </button>
                              )
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteLead(lead.id)}
                            aria-label={`Delete lead ${lead.name}`}
                            className="rounded-full p-1.5 text-light-outline hover:bg-error/10 hover:text-error transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </motion.div>
  );
}

export function QuoteModal(props: QuoteModalProps) {
  const { open, onClose, initialService } = props;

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
          <QuoteModalInner
            key={initialService || "default"}
            initialService={props.initialService}
            leads={props.leads}
            onClose={props.onClose}
            onSubmitLead={props.onSubmitLead}
            onUpdateLeadStatus={props.onUpdateLeadStatus}
            onDeleteLead={props.onDeleteLead}
            onSendToBoard={props.onSendToBoard}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
