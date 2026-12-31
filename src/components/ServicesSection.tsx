"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { ServiceCategory } from "@/lib/types";

interface ServicesSectionProps {
  onBuildPackage: (service: ServiceCategory) => void;
}

export function ServicesSection({ onBuildPackage }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="scroll-mt-24 mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-rust">
            Capabilities
          </span>
          <h2 className="type-headline-lg text-deep-navy mt-1">
            Providing Services
          </h2>
        </div>
        <p className="type-body-md text-light-on-surface-variant max-w-md">
          Modular digital marketing, web engineering, and brand systems tailored
          to accelerate growth in Somalia.
        </p>
      </div>

      {/* Asymmetric 12-column grid matching Stitch layout pixel-for-pixel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {SERVICES.map((service, index) => {
          const isWide = service.colSpan === "wide";
          return (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
                ease: [0.2, 0, 0, 1],
              }}
              className={`${
                isWide ? "lg:col-span-7" : "lg:col-span-5"
              } glass-surface rounded-[20px] p-7 lg:p-8 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-navy/15`}
            >
              <div>
                <header className="flex items-center gap-4 mb-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-burnt-rust font-headline text-[14px] font-bold text-white tabular-nums shadow-xs">
                    {service.number}
                  </span>
                  <h3 className="type-headline-md text-deep-navy">
                    {service.title}
                  </h3>
                </header>

                <p
                  className={`${
                    isWide ? "type-body-lg max-w-xl" : "type-body-md"
                  } text-light-on-surface-variant mb-6`}
                >
                  {service.summary}
                </p>

                <ul
                  className={`mb-8 ${
                    isWide
                      ? "grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                      : "flex flex-col gap-3"
                  }`}
                >
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2
                        className="h-4.5 w-4.5 shrink-0 text-burnt-rust"
                        aria-hidden="true"
                      />
                      <span className="type-body-md font-medium text-deep-navy">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer className="pt-5 border-t border-deep-navy/10">
                <button
                  type="button"
                  onClick={() => onBuildPackage(service)}
                  className="group inline-flex items-center gap-2 rounded-full border border-deep-navy/18 bg-white/85 px-5 py-2.5 font-label text-[13.5px] font-semibold text-deep-navy transition-all duration-200 hover:border-deep-navy hover:bg-white cursor-pointer"
                >
                  <span>Build Package</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </footer>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
