"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";
import { AGENCY_CONTACT } from "@/lib/data";

interface HeaderProps {
  activeSection: string;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: (open: boolean) => void;
  onOpenQuote: (service?: string) => void;
}

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", href: "#dashboard" },
  { id: "custom-board", label: "Custom Board", href: "#custom-board" },
  { id: "services", label: "Services", href: "#services" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "contact", label: "Contact Us", href: "#contact" },
];

export function Header({
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onOpenQuote,
}: HeaderProps) {
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onToggleMobileMenu(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen, onToggleMobileMenu]);

  return (
    <>
      <header className="glass-header sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          {/* Brand Wordmark */}
          <a
            href="#dashboard"
            className="flex flex-col leading-none rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-rust"
            aria-label="Khalid Digital Marketing Home"
          >
            <span className="font-display text-[22px] md:text-[24px] font-extrabold leading-none tracking-[-0.03em] text-deep-navy">
              {AGENCY_CONTACT.brand}
            </span>
            <span className="mt-1 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-light-on-surface-variant">
              {AGENCY_CONTACT.subtitle}
            </span>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative pb-1 font-label text-[14px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-deep-navy"
                      : "text-light-on-surface-variant hover:text-deep-navy"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-burnt-rust"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Contact + CTA + Mobile Hamburger */}
          <div className="flex items-center gap-4 lg:gap-6">
            <a
              href={AGENCY_CONTACT.phoneHref}
              className="hidden md:flex flex-col items-end text-right transition-opacity duration-200 hover:opacity-80"
            >
              <span className="font-label text-[11px] font-medium text-light-on-surface-variant">
                Let&apos;s Talk
              </span>
              <span className="font-label text-[13.5px] font-bold text-deep-navy tabular-nums">
                {AGENCY_CONTACT.phoneDisplay}
              </span>
            </a>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-burnt-rust px-6 py-2.5 text-white shadow-sm transition-all duration-200 hover:bg-rust-hover hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-rust focus-visible:ring-offset-2 cursor-pointer"
            >
              <span className="font-label text-[12.5px] font-semibold uppercase tracking-[0.06em]">
                Get In Touch
              </span>
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => onToggleMobileMenu(!mobileMenuOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-deep-navy/10 bg-white/85 text-deep-navy shadow-xs backdrop-blur-md transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-rust lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Frosted Glass Overlay Drawer (Pixel-matched to Stitch mobile mockup) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-warm-off-white/75 backdrop-blur-lg lg:hidden"
            onClick={() => onToggleMobileMenu(false)}
          >
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Drawer"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-[84px] rounded-[20px] glass-modal p-5 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between border-b border-deep-navy/10 pb-3">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-light-on-surface-variant">
                  Navigation
                </span>
                <span className="inline-flex items-center rounded-full bg-rust-tint px-3 py-1 font-label text-[12px] font-semibold text-burnt-rust">
                  Menu
                </span>
              </div>

              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={() => onToggleMobileMenu(false)}
                        className={`flex items-center justify-between rounded-[12px] px-4 py-3 font-label text-[14px] font-semibold transition-colors duration-150 ${
                          isActive
                            ? "border border-deep-navy/10 bg-white/95 text-deep-navy shadow-xs"
                            : "text-light-on-surface-variant hover:bg-white/60 hover:text-deep-navy"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            className="h-2.5 w-2.5 rounded-full bg-burnt-rust"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="h-4 w-4 text-light-outline"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-col gap-3 border-t border-deep-navy/10 pt-4">
                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="flex items-center justify-between rounded-[12px] bg-light-surface-container-low/90 px-4 py-3 transition-colors hover:bg-light-surface-container"
                >
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Let&apos;s Talk
                  </span>
                  <span className="font-label text-[14px] font-bold text-deep-navy tabular-nums">
                    {AGENCY_CONTACT.phoneDisplay}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onToggleMobileMenu(false);
                    onOpenQuote();
                  }}
                  className="w-full inline-flex items-center justify-center rounded-full bg-burnt-rust px-6 py-3.5 text-white shadow-sm transition-colors duration-200 hover:bg-rust-hover cursor-pointer"
                >
                  <span className="font-label text-[14px] font-semibold uppercase tracking-[0.06em]">
                    Get In Touch
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
