"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { AnimatePresence, motion } from "framer-motion";
import {
  Columns3,
  GripVertical,
  LayoutGrid,
  MessageSquare,
  Plus,
} from "lucide-react";
import { BOARD_COLUMNS } from "@/lib/data";
import { BoardColumnId, BoardItem } from "@/lib/types";

interface CustomBoardProps {
  items: BoardItem[];
  onMoveCard: (cardId: string, toColumn: BoardColumnId) => void;
  onOpenNewCard: () => void;
  onSelectCard: (item: BoardItem) => void;
}

type WorkspaceView = "board" | "mood";

interface CardVisualProps {
  item: BoardItem;
  isDragging?: boolean;
  isOverlay?: boolean;
}

function CardVisual({ item, isDragging, isOverlay }: CardVisualProps) {
  const primaryTag = item.tags[0] ?? "Campaign";
  const swatches = item.colorSwatches ?? ["#0f172a", "#c2410c", "#e7e5e4"];
  const ownerInitials = item.ownerInitials ?? "KA";
  const ownerBg =
    item.ownerColor === "rust" ? "bg-burnt-rust" : "bg-deep-navy";

  return (
    <div
      className={`glass-card-subtle rounded-[16px] p-4 flex flex-col gap-3 select-none transition-all duration-150 ${
        isOverlay
          ? "shadow-2xl ring-2 ring-burnt-rust/30 rotate-[1.5deg] bg-white/95"
          : isDragging
          ? "opacity-35 ring-1 ring-deep-navy/15"
          : "hover:-translate-y-0.5 hover:border-deep-navy/20 cursor-pointer"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-rust-tint px-2.5 py-0.5 font-label text-[11px] font-semibold text-burnt-rust">
          {primaryTag}
        </span>
        <div className="flex items-center gap-1" aria-label="Color swatches">
          {swatches.map((hex, i) => (
            <span
              key={`${item.id}-swatch-${i}`}
              style={{ backgroundColor: hex }}
              className="h-3 w-3 rounded-full border border-deep-navy/12"
              title={hex}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <h4 className="type-title-md text-deep-navy leading-snug">
            {item.title}
          </h4>
          <GripVertical
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-light-outline/60"
            aria-hidden="true"
          />
        </div>
        <p className="font-body text-[12.5px] leading-relaxed text-light-on-surface-variant line-clamp-2">
          {item.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2.5 border-t border-deep-navy/8">
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${ownerBg} font-label text-[11px] font-semibold text-white`}
        >
          {ownerInitials}
        </span>
        <span className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-on-surface-variant tabular-nums">
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          {item.comments}
        </span>
      </div>
    </div>
  );
}

interface DraggableBoardCardProps {
  item: BoardItem;
  onSelect: (item: BoardItem) => void;
}

function DraggableBoardCard({ item, onSelect }: DraggableBoardCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: item.id,
      data: { column: item.column },
    });

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open ${item.title}`}
      className="touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-rust rounded-[16px]"
    >
      <CardVisual item={item} isDragging={isDragging} />
    </div>
  );
}

interface DroppableColumnProps {
  columnId: BoardColumnId;
  title: string;
  badgeTone: "neutral" | "rust";
  items: BoardItem[];
  onSelectCard: (item: BoardItem) => void;
}

function DroppableColumn({
  columnId,
  title,
  badgeTone,
  items,
  onSelectCard,
}: DroppableColumnProps) {
  const { isOver, setNodeRef } = useDroppable({ id: columnId });

  return (
    <div
      ref={setNodeRef}
      data-column={columnId}
      className={`glass-surface rounded-[20px] p-4 flex flex-col gap-3.5 min-h-[260px] transition-all duration-150 ${
        isOver
          ? "ring-2 ring-burnt-rust/40 bg-white/85"
          : "ring-0"
      }`}
    >
      <div className="flex items-center justify-between px-1">
        <h3 className="type-title-md text-deep-navy">{title}</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 font-label text-[12px] font-semibold tabular-nums ${
            badgeTone === "rust"
              ? "bg-rust-tint text-burnt-rust"
              : "bg-light-surface-container text-deep-navy"
          }`}
        >
          {items.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3.5">
        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-[14px] border border-dashed border-deep-navy/15 bg-white/30 px-4 py-8 text-center">
            <span className="font-body text-[12.5px] text-light-outline">
              Drop a card here
            </span>
          </div>
        ) : (
          items.map((item) => (
            <DraggableBoardCard
              key={item.id}
              item={item}
              onSelect={onSelectCard}
            />
          ))
        )}
      </div>
    </div>
  );
}

export function CustomBoard({
  items,
  onMoveCard,
  onOpenNewCard,
  onSelectCard,
}: CustomBoardProps) {
  const [view, setView] = useState<WorkspaceView>("board");
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    }),
    useSensor(KeyboardSensor)
  );

  const activeCard = activeCardId
    ? items.find((i) => i.id === activeCardId) ?? null
    : null;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveCardId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCardId(null);

    if (!over) return;
    const cardId = String(active.id);
    const targetColumnId = String(over.id) as BoardColumnId;
    const validColumns: BoardColumnId[] = [
      "ideas",
      "in_design",
      "review",
      "live",
    ];
    if (validColumns.includes(targetColumnId)) {
      onMoveCard(cardId, targetColumnId);
    }
  };

  return (
    <section
      id="custom-board"
      className="scroll-mt-24 mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-8"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-rust">
            Costume Board — Creative &amp; Strategy Workspace
          </span>
          <h2 className="type-headline-lg text-deep-navy mt-1">Custom Board</h2>
          <p className="type-body-md text-light-on-surface-variant mt-2 max-w-xl">
            Collaborate on campaign concepts, brand palettes, and live creative
            approvals in one shared workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Board View / Mood Canvas Toggle */}
          <div
            role="tablist"
            aria-label="Workspace view"
            className="inline-flex items-center gap-1 rounded-full border border-deep-navy/10 bg-white/80 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              id="tab-board-view"
              aria-selected={view === "board"}
              onClick={() => setView("board")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer ${
                view === "board"
                  ? "bg-burnt-rust text-white shadow-xs"
                  : "text-light-on-surface-variant hover:text-deep-navy"
              }`}
            >
              <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
              Board View
            </button>
            <button
              type="button"
              role="tab"
              id="tab-mood-canvas"
              aria-selected={view === "mood"}
              onClick={() => setView("mood")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer ${
                view === "mood"
                  ? "bg-burnt-rust text-white shadow-xs"
                  : "text-light-on-surface-variant hover:text-deep-navy"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Mood Canvas
            </button>
          </div>

          {/* + New Card Button */}
          <button
            type="button"
            id="new-card-btn"
            onClick={onOpenNewCard}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-deep-navy/10 bg-white/85 px-5 py-2.5 text-deep-navy shadow-xs backdrop-blur-md transition-all duration-200 hover:bg-white hover:border-deep-navy/25 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-rust cursor-pointer"
          >
            <Plus className="h-4 w-4 text-burnt-rust" aria-hidden="true" />
            <span className="font-label text-[13.5px] font-semibold">
              New Card
            </span>
          </button>
        </div>
      </div>

      {/* Workspace Panels */}
      <AnimatePresence mode="wait">
        {view === "board" ? (
          <motion.div
            key="board-view"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <DndContext
              id="khalid-custom-board"
              sensors={sensors}
              collisionDetection={closestCorners}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {BOARD_COLUMNS.map((col) => (
                  <DroppableColumn
                    key={col.id}
                    columnId={col.id}
                    title={col.title}
                    badgeTone={col.badgeTone}
                    items={items.filter((i) => i.column === col.id)}
                    onSelectCard={onSelectCard}
                  />
                ))}
              </div>

              <DragOverlay dropAnimation={{ duration: 180, easing: "ease-out" }}>
                {activeCard ? (
                  <div className="w-[260px]">
                    <CardVisual item={activeCard} isOverlay />
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          </motion.div>
        ) : (
          <motion.div
            key="mood-canvas"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="glass-surface rounded-[20px] p-6 lg:p-8 flex flex-col gap-6"
          >
            {/* Curated Brand Direction Row (from Stitch) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card-subtle rounded-[16px] p-6 flex flex-col gap-4">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-burnt-rust">
                  Brand Palette Direction
                </span>
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-[12px] bg-deep-navy shadow-xs" />
                  <div className="h-14 w-14 rounded-[12px] bg-burnt-rust shadow-xs" />
                  <div className="h-14 w-14 rounded-[12px] bg-warm-off-white border border-deep-navy/10 shadow-xs" />
                </div>
                <p className="type-body-md text-light-on-surface-variant">
                  Deep Navy authority paired with Burnt Rust conversion
                  highlights on Warm Off-White.
                </p>
              </div>

              <div className="glass-card-subtle rounded-[16px] p-6 flex flex-col gap-4">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-burnt-rust">
                  Editorial Type Pairing
                </span>
                <p className="font-display text-[26px] font-extrabold tracking-[-0.03em] text-deep-navy">
                  Plus Jakarta Sans
                </p>
                <p className="type-body-md text-light-on-surface-variant">
                  Tight geometric headlines balanced with Inter body clarity for
                  executive dashboards.
                </p>
              </div>

              <div className="glass-card-subtle rounded-[16px] p-6 flex flex-col gap-4">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-burnt-rust">
                  Creative Tone
                </span>
                <p className="type-title-lg text-deep-navy">
                  Crisp Light Glassmorphism
                </p>
                <p className="type-body-md text-light-on-surface-variant">
                  Translucent layers, generous whitespace, and measurable
                  campaign storytelling.
                </p>
              </div>
            </div>

            {/* Live Mood Tiles linked to Board Cards */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="type-title-md text-deep-navy">
                  Active Creative Concepts ({items.length})
                </h3>
                <span className="font-label text-[12px] text-light-on-surface-variant">
                  Click any concept to inspect swatches &amp; comments
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item) => {
                  const swatches = item.colorSwatches ?? [
                    "#0f172a",
                    "#c2410c",
                    "#e7e5e4",
                  ];
                  const colLabel =
                    BOARD_COLUMNS.find((c) => c.id === item.column)?.title ??
                    item.column;
                  return (
                    <button
                      key={`mood-${item.id}`}
                      type="button"
                      onClick={() => onSelectCard(item)}
                      className="text-left glass-card-subtle rounded-[16px] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-deep-navy/20 cursor-pointer"
                    >
                      <div className="flex h-16 w-full">
                        {swatches.map((hex, i) => (
                          <div
                            key={`mood-bar-${item.id}-${i}`}
                            style={{ backgroundColor: hex }}
                            className="flex-1"
                          />
                        ))}
                      </div>
                      <div className="p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-rust-tint px-2.5 py-0.5 font-label text-[11px] font-semibold text-burnt-rust">
                            {item.tags[0] ?? "Campaign"}
                          </span>
                          <span className="font-label text-[11px] font-medium text-light-outline">
                            {colLabel}
                          </span>
                        </div>
                        <h4 className="type-title-md text-deep-navy">
                          {item.title}
                        </h4>
                        <p className="font-body text-[12.5px] text-light-on-surface-variant line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
