"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import { boardRepository, leadsRepository } from "@/lib/storage";
import {
  BoardColumnId,
  BoardItem,
  QuoteLead,
  QuoteStatus,
  ServiceCategory,
  ToastMessage,
} from "@/lib/types";
import { AboutSection } from "./AboutSection";
import { CardDetailDrawer, NewCardModal } from "./BoardModals";
import { CustomBoard } from "./CustomBoard";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroDashboard } from "./HeroDashboard";
import { PrivacyModal } from "./PrivacyModal";
import { QuoteModal } from "./QuoteModal";
import { ServicesSection } from "./ServicesSection";
import { Toast } from "./Toast";

const SECTION_IDS = ["dashboard", "custom-board", "services", "about", "contact"];

export function KhalidApp() {
  const boardItems = useSyncExternalStore(
    boardRepository.subscribe,
    boardRepository.getSnapshot,
    boardRepository.getServerSnapshot
  );

  const leads = useSyncExternalStore(
    leadsRepository.subscribe,
    leadsRepository.getSnapshot,
    leadsRepository.getServerSnapshot
  );

  const [activeSection, setActiveSection] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const [newCardOpen, setNewCardOpen] = useState(false);
  const [newCardDefaults, setNewCardDefaults] = useState<{
    title?: string;
    tag?: string;
    description?: string;
  }>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((title: string, description?: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({
      id: `toast-${Date.now()}`,
      title,
      description,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Scroll spy to highlight active nav link
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection("dashboard");
    };

    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 120;
      if (nearBottom) {
        setActiveSection("contact");
      } else {
        handleScroll();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const selectedCard = selectedCardId
    ? boardItems.find((item) => item.id === selectedCardId) ?? null
    : null;

  const handleOpenQuote = (service?: string) => {
    setQuoteService(service);
    setQuoteOpen(true);
  };

  const handleBuildPackage = (service: ServiceCategory) => {
    setQuoteService(service.selectValue);
    setQuoteOpen(true);
  };

  const handleSendServiceToBoard = (serviceName: string) => {
    setNewCardDefaults({
      title: `${serviceName} Package Brief`,
      tag: serviceName.split("&")[0].trim(),
      description: `Initial discovery brief for a ${serviceName} engagement. Add target audience, channels, and Q1 milestones.`,
    });
    setNewCardOpen(true);
    document
      .getElementById("custom-board")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCreateCard = (payload: {
    title: string;
    description: string;
    column: BoardColumnId;
    tag: string;
    ownerInitials: string;
    colorSwatches: string[];
  }) => {
    const newItem: BoardItem = {
      id: `card-${Date.now()}`,
      column: payload.column,
      title: payload.title,
      description: payload.description,
      tags: [payload.tag],
      colorSwatches: payload.colorSwatches,
      comments: 0,
      commentList: [],
      ownerInitials: payload.ownerInitials,
      ownerColor: boardItems.length % 2 === 0 ? "navy" : "rust",
      updatedAt: new Date().toISOString(),
    };
    boardRepository.update((prev) => [newItem, ...prev]);
    showToast("Card added to Custom Board", payload.title);
  };

  const handleMoveCard = (cardId: string, toColumn: BoardColumnId) => {
    boardRepository.update((prev) => {
      const target = prev.find((i) => i.id === cardId);
      if (!target || target.column === toColumn) return prev;
      return prev.map((item) =>
        item.id === cardId
          ? { ...item, column: toColumn, updatedAt: new Date().toISOString() }
          : item
      );
    });
  };

  const handleAddComment = (cardId: string, text: string, author: string) => {
    const initials =
      author
        .split(/\s+/)
        .map((part) => part[0] ?? "")
        .join("")
        .slice(0, 2)
        .toUpperCase() || "TM";

    boardRepository.update((prev) =>
      prev.map((item) => {
        if (item.id !== cardId) return item;
        const nextComments = [
          ...(item.commentList ?? []),
          {
            id: `c-${Date.now()}`,
            author,
            initials,
            role: "Team Member",
            text,
            createdAt: new Date().toISOString(),
          },
        ];
        return {
          ...item,
          comments: item.comments + 1,
          commentList: nextComments,
          updatedAt: new Date().toISOString(),
        };
      })
    );
    showToast("Comment posted", "Saved to browser storage.");
  };

  const handleDeleteCard = (cardId: string) => {
    const removed = boardItems.find((i) => i.id === cardId);
    boardRepository.update((prev) => prev.filter((item) => item.id !== cardId));
    setSelectedCardId(null);
    if (removed) {
      showToast("Card removed", removed.title);
    }
  };

  const handleSubmitLead = (payload: {
    name: string;
    phone: string;
    email: string;
    selectedService: string;
    notes?: string;
  }) => {
    const newLead: QuoteLead = {
      id: `lead-${Date.now()}`,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      selectedService: payload.selectedService,
      notes: payload.notes,
      status: "new",
      createdAt: new Date().toISOString(),
    };
    leadsRepository.update((prev) => [newLead, ...prev]);
    showToast(
      "Quote request saved",
      `${payload.selectedService} for ${payload.name}`
    );
  };

  const handleUpdateLeadStatus = (leadId: string, status: QuoteStatus) => {
    leadsRepository.update((prev) =>
      prev.map((lead) => (lead.id === leadId ? { ...lead, status } : lead))
    );
  };

  const handleDeleteLead = (leadId: string) => {
    leadsRepository.update((prev) => prev.filter((lead) => lead.id !== leadId));
    showToast("Lead deleted");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-warm-off-white text-deep-navy">
        {/* Subtle Ambient Background Orbs (Navy 5%, Rust 6%) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="ambient-navy absolute -top-48 -left-48 h-[420px] w-[420px] rounded-full blur-3xl scale-150" />
          <div className="ambient-rust absolute top-64 -right-32 h-[420px] w-[420px] rounded-full blur-3xl scale-150" />
          <div className="ambient-navy absolute bottom-32 left-1/3 h-[420px] w-[420px] rounded-full blur-3xl scale-150" />
        </div>

        <Header
          activeSection={activeSection}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={setMobileMenuOpen}
          onOpenQuote={handleOpenQuote}
        />

        <main className="relative z-10">
          <HeroDashboard onOpenQuote={handleOpenQuote} />

          <CustomBoard
            items={boardItems}
            onMoveCard={handleMoveCard}
            onOpenNewCard={() => {
              setNewCardDefaults({});
              setNewCardOpen(true);
            }}
            onSelectCard={(item) => setSelectedCardId(item.id)}
          />

          <ServicesSection onBuildPackage={handleBuildPackage} />

          <AboutSection />
        </main>

        <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

        {/* Interactive Modals & Drawers */}
        <NewCardModal
          open={newCardOpen}
          defaultTitle={newCardDefaults.title}
          defaultTag={newCardDefaults.tag}
          defaultDescription={newCardDefaults.description}
          onClose={() => setNewCardOpen(false)}
          onCreate={handleCreateCard}
        />

        <CardDetailDrawer
          item={selectedCard}
          onClose={() => setSelectedCardId(null)}
          onMoveCard={handleMoveCard}
          onAddComment={handleAddComment}
          onDeleteCard={handleDeleteCard}
        />

        <QuoteModal
          open={quoteOpen}
          initialService={quoteService}
          leads={leads}
          onClose={() => setQuoteOpen(false)}
          onSubmitLead={handleSubmitLead}
          onUpdateLeadStatus={handleUpdateLeadStatus}
          onDeleteLead={handleDeleteLead}
          onSendToBoard={handleSendServiceToBoard}
        />

        <PrivacyModal
          open={privacyOpen}
          onClose={() => setPrivacyOpen(false)}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
