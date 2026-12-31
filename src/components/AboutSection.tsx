"use client";

import { motion } from "framer-motion";
import { AGENCY_STATS, PROCESS_STEPS } from "@/lib/data";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-8"
    >
      {/* Split Story & High-Contrast Navy Stat Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Agency Story & Mission */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-6 flex flex-col gap-5"
        >
          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-rust">
            About Us
          </span>
          <h2 className="type-headline-lg text-deep-navy text-balance">
            Built in Somalia for Brands Ready to Lead
          </h2>
          <p className="type-body-lg text-light-on-surface-variant text-pretty">
            Khalid Digital Marketing Agency was founded with a clear conviction:
            Somali businesses deserve the same calibre of strategic design,
            search visibility, and performance engineering as global leaders.
          </p>
          <p className="type-body-md text-light-on-surface-variant text-pretty">
            From our base in Ceerigaabo, our multidisciplinary team works
            closely with founders, telecoms, retailers, and
            institutions—combining local market fluency with disciplined
            analytics and transparent collaboration.
          </p>
        </motion.div>

        {/* Right: Solid Navy Track Record Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-6"
        >
          <article className="rounded-[20px] bg-deep-navy p-8 lg:p-10 text-white shadow-xl">
            <header className="mb-8 border-b border-white/15 pb-4">
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-rust-tint">
                Agency Track Record
              </span>
              <h3 className="type-headline-md text-white mt-1">
                Measured Impact Since Day One
              </h3>
            </header>

            <div className="grid grid-cols-2 gap-x-8 gap-y-7">
              {AGENCY_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-[36px] md:text-[40px] font-bold leading-none tracking-[-0.03em] text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="type-body-md text-light-on-primary-container mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </motion.div>
      </div>

      {/* 4-Step Horizontal Glass Process Timeline */}
      <div className="mt-16">
        <h3 className="type-title-lg text-deep-navy mb-6">How We Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.25,
                delay: idx * 0.05,
                ease: [0.2, 0, 0, 1],
              }}
              className="glass-surface rounded-[20px] p-6 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-headline text-[20px] font-bold text-burnt-rust tabular-nums">
                  {step.number}
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <span
                    className="hidden md:block h-[2px] flex-1 ml-4 rounded-full bg-burnt-rust/35"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h4 className="type-title-md text-deep-navy">{step.title}</h4>
              <p className="type-body-md text-light-on-surface-variant">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
