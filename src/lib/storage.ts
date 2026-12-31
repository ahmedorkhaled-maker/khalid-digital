import { INITIAL_BOARD_ITEMS } from "./data";
import { BoardItem, QuoteLead } from "./types";

/**
 * Storage Repository Layer
 * ------------------------
 * Backed by localStorage with React 19 useSyncExternalStore subscriptions.
 * Structured as clean adapters so Supabase or Firebase can be dropped in
 * later without changing UI components.
 */

const STORAGE_KEYS = {
  BOARD_ITEMS: "khalid_digital_board_items_v1",
  QUOTE_LEADS: "khalid_digital_quote_leads_v1",
} as const;

const boardListeners = new Set<() => void>();
const leadsListeners = new Set<() => void>();

let boardCache: BoardItem[] | null = null;
let leadsCache: QuoteLead[] | null = null;

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function readBoard(): BoardItem[] {
  if (!isBrowser()) return INITIAL_BOARD_ITEMS;
  if (boardCache !== null) return boardCache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.BOARD_ITEMS);
    if (!raw) {
      boardCache = INITIAL_BOARD_ITEMS;
      return boardCache;
    }
    const parsed = JSON.parse(raw) as BoardItem[];
    boardCache =
      Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BOARD_ITEMS;
    return boardCache;
  } catch {
    boardCache = INITIAL_BOARD_ITEMS;
    return boardCache;
  }
}

function readLeads(): QuoteLead[] {
  if (!isBrowser()) return [];
  if (leadsCache !== null) return leadsCache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.QUOTE_LEADS);
    if (!raw) {
      leadsCache = [];
      return leadsCache;
    }
    const parsed = JSON.parse(raw) as QuoteLead[];
    leadsCache = Array.isArray(parsed) ? parsed : [];
    return leadsCache;
  } catch {
    leadsCache = [];
    return leadsCache;
  }
}

export const boardRepository = {
  getServerSnapshot(): BoardItem[] {
    return INITIAL_BOARD_ITEMS;
  },

  getSnapshot(): BoardItem[] {
    return readBoard();
  },

  subscribe(listener: () => void): () => void {
    boardListeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.BOARD_ITEMS) {
        boardCache = null;
        listener();
      }
    };
    if (isBrowser()) window.addEventListener("storage", onStorage);
    return () => {
      boardListeners.delete(listener);
      if (isBrowser()) window.removeEventListener("storage", onStorage);
    };
  },

  set(next: BoardItem[]): void {
    boardCache = next;
    if (isBrowser()) {
      try {
        window.localStorage.setItem(
          STORAGE_KEYS.BOARD_ITEMS,
          JSON.stringify(next)
        );
      } catch {
        // Ignore quota errors in private browsing contexts
      }
    }
    boardListeners.forEach((l) => l());
  },

  update(updater: (prev: BoardItem[]) => BoardItem[]): void {
    this.set(updater(readBoard()));
  },

  reset(): BoardItem[] {
    if (isBrowser()) {
      window.localStorage.removeItem(STORAGE_KEYS.BOARD_ITEMS);
    }
    boardCache = INITIAL_BOARD_ITEMS;
    boardListeners.forEach((l) => l());
    return INITIAL_BOARD_ITEMS;
  },
};

const EMPTY_LEADS: QuoteLead[] = [];

export const leadsRepository = {
  getServerSnapshot(): QuoteLead[] {
    return EMPTY_LEADS;
  },

  getSnapshot(): QuoteLead[] {
    return readLeads();
  },

  subscribe(listener: () => void): () => void {
    leadsListeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.QUOTE_LEADS) {
        leadsCache = null;
        listener();
      }
    };
    if (isBrowser()) window.addEventListener("storage", onStorage);
    return () => {
      leadsListeners.delete(listener);
      if (isBrowser()) window.removeEventListener("storage", onStorage);
    };
  },

  set(next: QuoteLead[]): void {
    leadsCache = next;
    if (isBrowser()) {
      try {
        window.localStorage.setItem(
          STORAGE_KEYS.QUOTE_LEADS,
          JSON.stringify(next)
        );
      } catch {
        // Ignore quota errors
      }
    }
    leadsListeners.forEach((l) => l());
  },

  update(updater: (prev: QuoteLead[]) => QuoteLead[]): void {
    this.set(updater(readLeads()));
  },
};
