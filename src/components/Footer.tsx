"use client";

import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { AGENCY_CONTACT } from "@/lib/data";

interface FooterProps {
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative z-10 bg-deep-navy text-white pt-16 pb-10 mt-8"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          {/* Column 1: Brand & Social Icons */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col leading-none">
              <span className="font-display text-[24px] font-extrabold tracking-[-0.03em] text-white">
                {AGENCY_CONTACT.brand}
              </span>
              <span className="mt-1.5 font-label text-[10.5px] font-semibold uppercase tracking-[0.14em] text-light-on-primary-container">
                {AGENCY_CONTACT.subtitleFull}
              </span>
            </div>

            <p className="type-body-md text-light-on-primary-container max-w-xs">
              Editorial web design, SEO, and performance marketing built for
              growth across Somalia.
            </p>

            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-light-on-primary-container transition-colors duration-200 hover:border-burnt-rust hover:bg-burnt-rust hover:text-white"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-light-on-primary-container transition-colors duration-200 hover:border-burnt-rust hover:bg-burnt-rust hover:text-white"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-light-on-primary-container transition-colors duration-200 hover:border-burnt-rust hover:bg-burnt-rust hover:text-white"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="type-title-md text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href="#dashboard"
                  className="type-body-md text-light-on-primary-container transition-colors hover:text-burnt-rust"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#custom-board"
                  className="type-body-md text-light-on-primary-container transition-colors hover:text-burnt-rust"
                >
                  Custom Board
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="type-body-md text-light-on-primary-container transition-colors hover:text-burnt-rust"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="type-body-md text-light-on-primary-container transition-colors hover:text-burnt-rust"
                >
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="type-body-md text-light-on-primary-container transition-colors hover:text-burnt-rust cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col gap-4">
            <h3 className="type-title-md text-white">Contact Info</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin
                  className="h-4.5 w-4.5 shrink-0 text-burnt-rust mt-0.5"
                  aria-hidden="true"
                />
                <span className="type-body-md text-light-on-primary-container">
                  {AGENCY_CONTACT.location}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="h-4.5 w-4.5 shrink-0 text-burnt-rust mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <a
                    href={AGENCY_CONTACT.phoneHref}
                    className="type-body-md text-light-on-primary-container transition-colors hover:text-white tabular-nums"
                  >
                    {AGENCY_CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={AGENCY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-[11px] font-medium text-burnt-rust hover:text-rust-tint transition-colors mt-0.5"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="h-4.5 w-4.5 shrink-0 text-burnt-rust mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="type-body-md text-light-on-primary-container transition-colors hover:text-white"
                >
                  {AGENCY_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Minimalist Ceerigaabo Location Map Widget */}
          <div className="flex flex-col">
            <div className="relative overflow-hidden rounded-[20px] border border-white/15 bg-light-primary-container p-4 flex flex-col justify-between min-h-[192px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 280 140"
                className="w-full h-28 rounded-[12px] bg-deep-navy/75"
              >
                <path
                  d="M0 30 H280 M0 70 H280 M0 110 H280 M45 0 V140 M115 0 V140 M195 0 V140 M245 0 V140"
                  stroke="#E2E8F0"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
                <path
                  d="M20 120 Q 110 80 195 55 T 270 25"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeOpacity="0.28"
                  strokeWidth="3"
                />
                <circle cx="145" cy="68" r="22" fill="#c2410c" fillOpacity="0.22" />
                <circle cx="145" cy="68" r="10" fill="#c2410c" fillOpacity="0.35" />
              </svg>

              {/* Prominent Rust Marker Pin */}
              <div className="pointer-events-none absolute top-[44px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                <MapPin
                  className="h-8 w-8 text-burnt-rust fill-burnt-rust stroke-deep-navy"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="font-label text-[12px] font-semibold text-light-on-primary-container">
                  Ceerigaabo HQ
                </span>
                <a
                  href={AGENCY_CONTACT.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-burnt-rust px-3.5 py-1.5 font-label text-[11.5px] font-semibold text-white transition-colors duration-200 hover:bg-rust-hover"
                >
                  <Navigation className="h-3 w-3" aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="type-body-md text-light-on-primary-container">
            © 2026 Khalid Digital Marketing Agency. All rights reserved.
          </p>
          <span className="font-label text-[12px] font-semibold text-light-on-primary-container">
            Ceerigaabo · Somalia
          </span>
        </div>
      </div>
    </footer>
  );
}
