"use client";

import { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Megaphone,
  MousePointerClick,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ANALYTICS_DATA, SERVICE_OPTIONS } from "@/lib/data";
import { AnalyticsTimeframe } from "@/lib/types";

interface HeroDashboardProps {
  onOpenQuote: (selectedService?: string) => void;
}

const VALUE_PROPS = [
  "Professional Website Design",
  "Results-Driven Marketing",
  "Search Engine Optimisation, Google Ads & PPC",
];

const TIMEFRAMES: AnalyticsTimeframe[] = ["7D", "30D", "90D"];

const emptySubscribe = () => () => {};

interface CustomTooltipProps {
  active?: boolean;
  label?: string;
  payload?: Array<{
    name?: string;
    value?: number;
    dataKey?: string;
    color?: string;
  }>;
}

function ChartTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const traffic = payload.find((p) => p.dataKey === "traffic")?.value ?? 0;
  const conversions =
    payload.find((p) => p.dataKey === "conversions")?.value ?? 0;
  const cvr = traffic > 0 ? ((conversions / traffic) * 100).toFixed(1) : "0.0";

  return (
    <div className="glass-modal rounded-[14px] px-4 py-3 text-left">
      <p className="font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-light-on-surface-variant mb-2">
        {label}
      </p>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-5">
          <span className="flex items-center gap-2 font-body text-[13px] text-deep-navy">
            <span className="h-2 w-2 rounded-full bg-deep-navy" />
            Traffic
          </span>
          <span className="font-label text-[13px] font-bold text-deep-navy tabular-nums">
            {traffic.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between gap-5">
          <span className="flex items-center gap-2 font-body text-[13px] text-deep-navy">
            <span className="h-2 w-2 rounded-full bg-burnt-rust" />
            Conversions
          </span>
          <span className="font-label text-[13px] font-bold text-burnt-rust tabular-nums">
            {conversions.toLocaleString()}
          </span>
        </div>
        <div className="mt-1 border-t border-deep-navy/10 pt-1.5 flex items-center justify-between gap-5">
          <span className="font-label text-[11px] text-light-on-surface-variant">
            Conv. Rate
          </span>
          <span className="font-label text-[11px] font-bold text-success tabular-nums">
            {cvr}%
          </span>
        </div>
      </div>
    </div>
  );
}

export function HeroDashboard({ onOpenQuote }: HeroDashboardProps) {
  const [selectedService, setSelectedService] = useState("");
  const [timeframe, setTimeframe] = useState<AnalyticsTimeframe>("30D");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const currentSnapshot = ANALYTICS_DATA[timeframe];

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenQuote(selectedService || "Digital Marketing & SEO");
  };

  return (
    <section
      id="dashboard"
      className="scroll-mt-24 mx-auto max-w-7xl px-6 pt-12 pb-16 md:pt-14 md:pb-20 lg:px-8"
    >
      {/* Hero Split Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <div className="inline-flex w-fit items-center gap-2 rounded-full glass-card-subtle px-4 py-1.5">
            <span
              className="inline-block h-2 w-2 rounded-full bg-burnt-rust"
              aria-hidden="true"
            />
            <span className="font-label text-[12px] font-semibold text-deep-navy">
              Somalia&apos;s Growth-Focused Digital Partner
            </span>
          </div>

          <h1 className="type-display-lg text-deep-navy text-balance">
            Digital Marketing Agency in Somalia
          </h1>

          <p className="type-body-lg text-light-on-surface-variant max-w-xl text-pretty">
            We partner with ambitious Somali enterprises and regional brands to
            build high-converting digital products, measurable ad campaigns, and
            lasting market authority.
          </p>

          {/* 3 Value Propositions with Rust circular checkmarks */}
          <ul className="flex flex-col gap-3.5">
            {VALUE_PROPS.map((prop) => (
              <li key={prop} className="flex items-center gap-3.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-burnt-rust text-white shadow-xs">
                  <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                </span>
                <span className="type-title-md text-deep-navy">{prop}</span>
              </li>
            ))}
          </ul>

          {/* Interactive Frosted Quote Bar Pill */}
          <div className="mt-2">
            <form
              id="hero-quote-form"
              onSubmit={handleQuoteSubmit}
              className="glass-surface flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-[16px] sm:rounded-full p-2 max-w-[540px]"
            >
              <div className="relative flex-1">
                <label htmlFor="hero-service-select" className="sr-only">
                  Select Service
                </label>
                <select
                  id="hero-service-select"
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full appearance-none rounded-full border-0 bg-transparent py-3 pl-5 pr-10 font-body text-[14px] font-medium text-deep-navy focus:outline-none focus:ring-0 cursor-pointer"
                >
                  <option value="">Select Service</option>
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-light-on-surface-variant"
                  aria-hidden="true"
                />
              </div>
              <button
                type="submit"
                id="hero-get-quote-btn"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-burnt-rust px-6 py-3 text-white shadow-sm transition-all duration-200 hover:bg-rust-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-rust focus-visible:ring-offset-2 cursor-pointer"
              >
                <span className="font-label text-[12.5px] font-semibold uppercase tracking-[0.06em]">
                  Get A Free Quote
                </span>
              </button>
            </form>
          </div>
        </motion.div>

        {/* Right Column: Client Growth Snapshot Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-surface rounded-[20px] p-7 lg:p-8 flex flex-col gap-5 transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-start justify-between gap-4 border-b border-deep-navy/10 pb-4">
              <div>
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-light-on-surface-variant">
                  Client Growth Snapshot
                </span>
                <h2 className="type-title-lg text-deep-navy mt-1">
                  Q4 Regional Benchmark
                </h2>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-rust-tint px-3 py-1 font-label text-[12px] font-semibold text-burnt-rust">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-burnt-rust"
                  aria-hidden="true"
                />
                Live Sync
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card-subtle rounded-[16px] p-4">
                <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                  Organic Reach
                </span>
                <p className="font-headline text-[24px] font-bold leading-8 tracking-[-0.02em] text-deep-navy tabular-nums mt-1">
                  148.2K
                </p>
                <span className="font-label text-[12px] font-semibold text-success tabular-nums">
                  +34% MoM
                </span>
              </div>

              <div className="glass-card-subtle rounded-[16px] p-4">
                <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                  Qualified Leads
                </span>
                <p className="font-headline text-[24px] font-bold leading-8 tracking-[-0.02em] text-deep-navy tabular-nums mt-1">
                  2,840
                </p>
                <span className="font-label text-[12px] font-semibold text-burnt-rust tabular-nums">
                  4.8% CVR
                </span>
              </div>
            </div>

            <div className="rounded-[16px] bg-deep-navy p-5 text-white flex items-center justify-between gap-4">
              <div>
                <span className="font-label text-[12px] font-medium text-light-on-primary-container">
                  Blended Return on Ad Spend
                </span>
                <p className="font-headline text-[32px] md:text-[36px] font-bold leading-tight tracking-[-0.03em] text-white tabular-nums mt-1">
                  3.6x ROI
                </p>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-burnt-rust text-white shadow-sm">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Executive Dashboard Preview */}
      <div className="mt-16 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-burnt-rust">
              Executive Dashboard Preview
            </span>
            <h2 className="type-headline-lg text-deep-navy mt-1">
              Real-Time Campaign Performance
            </h2>
          </div>
          <p className="type-body-md text-light-on-surface-variant">
            Unified reporting across Search, Social, and Web
          </p>
        </div>

        {/* 4 Glass KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Active Campaigns */}
          <article className="glass-surface rounded-[20px] p-6 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-navy/15">
            <header className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Active Campaigns
              </h3>
              <Megaphone
                className="h-4.5 w-4.5 text-burnt-rust"
                aria-hidden="true"
              />
            </header>
            <div>
              <p className="font-headline text-[34px] font-bold leading-none tracking-[-0.03em] text-deep-navy tabular-nums">
                {currentSnapshot.kpis.activeCampaigns}
              </p>
              <p className="type-body-md text-light-on-surface-variant mt-2">
                {currentSnapshot.kpis.activeCampaignsSub}
              </p>
            </div>
          </article>

          {/* Traffic Growth */}
          <article className="glass-surface rounded-[20px] p-6 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-navy/15">
            <header className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Traffic Growth
              </h3>
              <span className="rounded-full bg-rust-tint px-2.5 py-0.5 font-label text-[11px] font-semibold text-burnt-rust tabular-nums">
                {currentSnapshot.kpis.trafficGrowthBadge}
              </span>
            </header>
            <div>
              <p className="font-headline text-[34px] font-bold leading-none tracking-[-0.03em] text-deep-navy tabular-nums">
                {currentSnapshot.kpis.trafficGrowth}
              </p>
              <p className="type-body-md text-light-on-surface-variant mt-2">
                Qualified organic &amp; paid visits
              </p>
            </div>
          </article>

          {/* Conversion Rate */}
          <article className="glass-surface rounded-[20px] p-6 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-navy/15">
            <header className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Conversion Rate
              </h3>
              <MousePointerClick
                className="h-4.5 w-4.5 text-deep-navy"
                aria-hidden="true"
              />
            </header>
            <div>
              <p className="font-headline text-[34px] font-bold leading-none tracking-[-0.03em] text-deep-navy tabular-nums">
                {currentSnapshot.kpis.conversionRate}
              </p>
              <p className="type-body-md text-light-on-surface-variant mt-2">
                Landing page &amp; lead forms
              </p>
            </div>
          </article>

          {/* Ad Spend ROI */}
          <article className="glass-surface rounded-[20px] p-6 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-navy/15">
            <header className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                Ad Spend ROI
              </h3>
              <span className="rounded-full bg-navy-tint px-2.5 py-0.5 font-label text-[11px] font-semibold text-deep-navy">
                Verified
              </span>
            </header>
            <div>
              <p className="font-headline text-[34px] font-bold leading-none tracking-[-0.03em] text-deep-navy tabular-nums">
                {currentSnapshot.kpis.adSpendRoi}
              </p>
              <p className="type-body-md text-light-on-surface-variant mt-2">
                Return on Google &amp; Meta spend
              </p>
            </div>
          </article>
        </div>

        {/* Interactive Recharts Area Chart */}
        <div className="glass-surface rounded-[20px] p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="type-title-lg text-deep-navy">
                Traffic vs. Conversions
              </h3>
              <div className="flex flex-wrap items-center gap-5 mt-2">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full bg-deep-navy"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[12px] font-semibold text-deep-navy">
                    Traffic
                  </span>
                  <span
                    id="chart-traffic-total"
                    className="font-label text-[12px] font-semibold text-light-on-surface-variant tabular-nums"
                  >
                    {currentSnapshot.trafficTotal}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full bg-burnt-rust"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[12px] font-semibold text-deep-navy">
                    Conversions
                  </span>
                  <span
                    id="chart-conversions-total"
                    className="font-label text-[12px] font-semibold text-burnt-rust tabular-nums"
                  >
                    {currentSnapshot.conversionsTotal}
                  </span>
                </div>
              </div>
            </div>

            {/* 7D / 30D / 90D Timeframe Toggle */}
            <div
              role="tablist"
              aria-label="Chart timeframe"
              className="inline-flex w-fit items-center gap-1 rounded-full border border-deep-navy/10 bg-white/80 p-1"
            >
              {TIMEFRAMES.map((tf) => {
                const isSelected = timeframe === tf;
                return (
                  <button
                    key={tf}
                    type="button"
                    role="tab"
                    id={`timeframe-${tf}`}
                    aria-selected={isSelected}
                    onClick={() => setTimeframe(tf)}
                    className={`rounded-full px-4 py-1.5 font-label text-[12px] font-semibold transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? "bg-deep-navy text-white shadow-xs"
                        : "text-light-on-surface-variant hover:text-deep-navy"
                    }`}
                  >
                    {tf}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-[260px] w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={currentSnapshot.series}
                  margin={{ top: 12, right: 12, left: 12, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="khalidNavyArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0f172a" stopOpacity={0.14} />
                      <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="khalidRustArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#c2410c" stopOpacity={0.22} />
                      <stop offset="100%" stopColor="#c2410c" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke="#0f172a"
                    strokeOpacity={0.07}
                    strokeDasharray="4 4"
                  />
                  <XAxis
                    dataKey="label"
                    axisLine={{ stroke: "#0f172a", strokeOpacity: 0.1 }}
                    tickLine={false}
                    tick={{
                      fill: "#64748b",
                      fontSize: 12,
                      fontWeight: 500,
                    }}
                    dy={10}
                    interval="preserveStartEnd"
                  />
                  <YAxis yAxisId="traffic" hide domain={[0, "dataMax + 2500"]} />
                  <YAxis
                    yAxisId="conversions"
                    hide
                    orientation="right"
                    domain={[0, "dataMax + 260"]}
                  />
                  <Tooltip
                    content={<ChartTooltip />}
                    cursor={{
                      stroke: "#0f172a",
                      strokeOpacity: 0.14,
                      strokeWidth: 1,
                      strokeDasharray: "4 4",
                    }}
                  />
                  <Area
                    yAxisId="traffic"
                    type="monotone"
                    dataKey="traffic"
                    name="Traffic"
                    stroke="#0f172a"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#khalidNavyArea)"
                    activeDot={{
                      r: 5,
                      fill: "#0f172a",
                      stroke: "#ffffff",
                      strokeWidth: 2,
                    }}
                    animationDuration={450}
                  />
                  <Area
                    yAxisId="conversions"
                    type="monotone"
                    dataKey="conversions"
                    name="Conversions"
                    stroke="#c2410c"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#khalidRustArea)"
                    activeDot={{
                      r: 5,
                      fill: "#c2410c",
                      stroke: "#ffffff",
                      strokeWidth: 2,
                    }}
                    animationDuration={450}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full rounded-[12px] bg-light-surface-container-low/50 animate-pulse" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
