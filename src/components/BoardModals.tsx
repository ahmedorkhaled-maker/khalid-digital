"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Send, Trash2, X } from "lucide-react";
import { BOARD_COLUMNS, SWATCH_PRESETS } from "@/lib/data";
import { BoardColumnId, BoardItem } from "@/lib/types";

interface NewCardModalProps {
  open: boolean;
  defaultTitle?: string;
  defaultTag?: string;
  defaultDescription?: string;
  onClose: () => void;
  onCreate: (card: {
    title: string;
    description: string;
    column: BoardColumnId;
    tag: string;
    ownerInitials: string;
    colorSwatches: string[];
  }) => void;
}

function NewCardForm({
  defaultTitle = "",
  defaultTag = "New Sprint",
  defaultDescription = "",
  onClose,
  onCreate,
}: Omit<NewCardModalProps, "open">) {
  const [title, setTitle] = useState(defaultTitle);
  const [description, setDescription] = useState(defaultDescription);
  const [column, setColumn] = useState<BoardColumnId>("ideas");
  const [tag, setTag] = useState(defaultTag || "New Sprint");
  const [ownerInitials, setOwnerInitials] = useState("KA");
  const [presetIndex, setPresetIndex] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({
      title: title.trim(),
      description:
        description.trim() ||
        "Collaborative campaign brief created inside the Khalid Digital Custom Board.",
      column,
      tag: tag.trim() || "Campaign",
      ownerInitials: (ownerInitials.trim().slice(0, 2) || "KA").toUpperCase(),
      colorSwatches: SWATCH_PRESETS[presetIndex].colors,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label
          htmlFor="card-title-input"
          className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
        >
          Card Title *
        </label>
        <input
          id="card-title-input"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Burao Retail Ramadan Campaign"
          className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-4 py-2.5 font-body text-[14px] text-deep-navy placeholder:text-light-outline focus:border-burnt-rust focus:outline-none focus:ring-2 focus:ring-burnt-rust/20"
        />
      </div>

      <div>
        <label
          htmlFor="card-desc-input"
          className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
        >
          Short Description
        </label>
        <textarea
          id="card-desc-input"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Outline campaign objective, audience, and key deliverables..."
          className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-4 py-2.5 font-body text-[14px] text-deep-navy placeholder:text-light-outline focus:border-burnt-rust focus:outline-none focus:ring-2 focus:ring-burnt-rust/20 resize-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label
            htmlFor="card-column-select"
            className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
          >
            Column
          </label>
          <select
            id="card-column-select"
            value={column}
            onChange={(e) => setColumn(e.target.value as BoardColumnId)}
            className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-3 py-2.5 font-body text-[13.5px] text-deep-navy focus:border-burnt-rust focus:outline-none"
          >
            {BOARD_COLUMNS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="card-tag-input"
            className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
          >
            Status Tag
          </label>
          <input
            id="card-tag-input"
            type="text"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="SEO & Content"
            className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-3 py-2.5 font-body text-[13.5px] text-deep-navy focus:border-burnt-rust focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="card-owner-input"
            className="block font-label text-[12px] font-semibold text-deep-navy mb-1.5"
          >
            Owner
          </label>
          <input
            id="card-owner-input"
            type="text"
            maxLength={2}
            value={ownerInitials}
            onChange={(e) => setOwnerInitials(e.target.value)}
            placeholder="KA"
            className="w-full rounded-[12px] border border-deep-navy/12 bg-white/85 px-3 py-2.5 font-body text-[13.5px] uppercase text-deep-navy focus:border-burnt-rust focus:outline-none"
          />
        </div>
      </div>

      <div>
        <span className="block font-label text-[12px] font-semibold text-deep-navy mb-2">
          Palette Swatches
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SWATCH_PRESETS.map((preset, idx) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setPresetIndex(idx)}
              className={`rounded-[12px] border p-2.5 flex flex-col items-start gap-1.5 transition-all cursor-pointer ${
                presetIndex === idx
                  ? "border-burnt-rust bg-rust-tint/40 ring-1 ring-burnt-rust/30"
                  : "border-deep-navy/10 bg-white/70 hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-1">
                {preset.colors.map((hex) => (
                  <span
                    key={hex}
                    style={{ backgroundColor: hex }}
                    className="h-3.5 w-3.5 rounded-full border border-deep-navy/15"
                  />
                ))}
              </div>
              <span className="font-label text-[11px] font-semibold text-deep-navy">
                {preset.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-end gap-3 pt-4 border-t border-deep-navy/10">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-deep-navy/15 bg-white/80 px-5 py-2.5 font-label text-[13px] font-semibold text-deep-navy transition-colors hover:bg-white cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-full bg-burnt-rust px-6 py-2.5 font-label text-[13px] font-semibold uppercase tracking-[0.05em] text-white shadow-sm transition-colors hover:bg-rust-hover cursor-pointer"
        >
          Add to Board
        </button>
      </div>
    </form>
  );
}

export function NewCardModal({
  open,
  defaultTitle = "",
  defaultTag = "New Sprint",
  defaultDescription = "",
  onClose,
  onCreate,
}: NewCardModalProps) {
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
            aria-labelledby="new-card-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-modal w-full max-w-lg rounded-[20px] p-6 lg:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-deep-navy/10 pb-4 mb-5">
              <div>
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-rust">
                  Custom Board
                </span>
                <h3
                  id="new-card-modal-title"
                  className="type-headline-md text-deep-navy mt-0.5"
                >
                  Create Campaign Card
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-deep-navy/10 bg-white/80 text-deep-navy transition-colors hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <NewCardForm
              key={`${defaultTitle}-${defaultTag}`}
              defaultTitle={defaultTitle}
              defaultTag={defaultTag}
              defaultDescription={defaultDescription}
              onClose={onClose}
              onCreate={onCreate}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CardDetailDrawerProps {
  item: BoardItem | null;
  onClose: () => void;
  onMoveCard: (cardId: string, toColumn: BoardColumnId) => void;
  onAddComment: (cardId: string, text: string, author: string) => void;
  onDeleteCard: (cardId: string) => void;
}

export function CardDetailDrawer({
  item,
  onClose,
  onMoveCard,
  onAddComment,
  onDeleteCard,
}: CardDetailDrawerProps) {
  const [commentText, setCommentText] = useState("");
  const [authorName, setAuthorName] = useState("Khalid Abdi");

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item || !commentText.trim()) return;
    onAddComment(item.id, commentText.trim(), authorName.trim() || "Team Member");
    setCommentText("");
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex justify-end bg-deep-navy/25 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="card-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-modal h-full w-full max-w-md flex flex-col border-l border-deep-navy/10"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-deep-navy/10 px-6 py-5">
              <div className="flex flex-col gap-2">
                <span className="inline-flex w-fit rounded-full bg-rust-tint px-2.5 py-0.5 font-label text-[11px] font-semibold text-burnt-rust">
                  {item.tags[0] ?? "Campaign"}
                </span>
                <h3
                  id="card-drawer-title"
                  className="type-headline-md text-deep-navy leading-snug"
                >
                  {item.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close card drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-deep-navy/10 bg-white/80 text-deep-navy transition-colors hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-6">
              {/* Description */}
              <div>
                <h4 className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-light-on-surface-variant mb-2">
                  Brief &amp; Scope
                </h4>
                <p className="type-body-md text-deep-navy/90">
                  {item.description}
                </p>
              </div>

              {/* Column Switcher */}
              <div>
                <h4 className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-light-on-surface-variant mb-2">
                  Stage
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {BOARD_COLUMNS.map((col) => {
                    const active = item.column === col.id;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => onMoveCard(item.id, col.id)}
                        className={`rounded-[10px] border px-3 py-2 font-label text-[12px] font-semibold transition-all cursor-pointer ${
                          active
                            ? "border-burnt-rust bg-burnt-rust text-white"
                            : "border-deep-navy/10 bg-white/75 text-deep-navy hover:bg-white"
                        }`}
                      >
                        {col.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brand Swatches */}
              <div>
                <h4 className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-light-on-surface-variant mb-2">
                  Color Swatches
                </h4>
                <div className="flex flex-wrap items-center gap-2.5">
                  {(item.colorSwatches ?? ["#0f172a", "#c2410c", "#e7e5e4"]).map(
                    (hex, idx) => (
                      <div
                        key={`${item.id}-drawer-swatch-${idx}`}
                        className="inline-flex items-center gap-2 rounded-full border border-deep-navy/10 bg-white/80 px-3 py-1.5"
                      >
                        <span
                          style={{ backgroundColor: hex }}
                          className="h-3.5 w-3.5 rounded-full border border-deep-navy/15"
                        />
                        <span className="font-label text-[11.5px] font-semibold text-deep-navy uppercase tabular-nums">
                          {hex}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Comments Thread */}
              <div className="border-t border-deep-navy/10 pt-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-light-on-surface-variant">
                    <MessageSquare className="h-3.5 w-3.5 text-burnt-rust" />
                    Comments ({item.comments})
                  </h4>
                </div>

                <div className="flex flex-col gap-2.5">
                  {(item.commentList ?? []).length === 0 ? (
                    <p className="rounded-[12px] bg-light-surface-container-low/80 px-4 py-3 font-body text-[13px] text-light-on-surface-variant">
                      No notes yet. Add feedback for the creative team below.
                    </p>
                  ) : (
                    (item.commentList ?? []).map((comment) => (
                      <div
                        key={comment.id}
                        className="rounded-[14px] border border-deep-navy/8 bg-white/85 p-3.5 flex flex-col gap-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-deep-navy font-label text-[10px] font-semibold text-white">
                              {comment.initials}
                            </span>
                            <span className="font-label text-[12.5px] font-semibold text-deep-navy">
                              {comment.author}
                            </span>
                          </div>
                          <span className="font-label text-[11px] text-light-outline">
                            {comment.role}
                          </span>
                        </div>
                        <p className="font-body text-[13px] leading-relaxed text-deep-navy/85 pl-8">
                          {comment.text}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Add Comment Form */}
                <form
                  onSubmit={handleCommentSubmit}
                  className="mt-2 flex flex-col gap-2.5 rounded-[14px] border border-deep-navy/10 bg-white/75 p-3"
                >
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-[8px] border border-deep-navy/10 bg-white/90 px-3 py-1.5 font-body text-[12.5px] text-deep-navy focus:border-burnt-rust focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write an update or approval note..."
                      className="flex-1 rounded-[8px] border border-deep-navy/10 bg-white/90 px-3 py-2 font-body text-[13px] text-deep-navy placeholder:text-light-outline focus:border-burnt-rust focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Post comment"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-burnt-rust text-white transition-colors hover:bg-rust-hover cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-deep-navy/10 px-6 py-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onDeleteCard(item.id)}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-[12px] font-semibold text-error transition-colors hover:bg-error/10 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Card
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-deep-navy px-5 py-2 font-label text-[12.5px] font-semibold text-white transition-colors hover:bg-deep-navy/90 cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
