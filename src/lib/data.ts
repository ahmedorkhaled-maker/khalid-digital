import {
  AnalyticsSnapshot,
  AnalyticsTimeframe,
  BoardColumnId,
  BoardItem,
  ServiceCategory,
} from "./types";

export const BOARD_COLUMNS: {
  id: BoardColumnId;
  title: string;
  description: string;
  badgeTone: "neutral" | "rust";
}[] = [
  {
    id: "ideas",
    title: "Ideas",
    description: "Concepts & discovery briefs",
    badgeTone: "neutral",
  },
  {
    id: "in_design",
    title: "In Design",
    description: "Active creative & build sprints",
    badgeTone: "neutral",
  },
  {
    id: "review",
    title: "Client Review",
    description: "Awaiting stakeholder sign-off",
    badgeTone: "neutral",
  },
  {
    id: "live",
    title: "Live",
    description: "Published & generating results",
    badgeTone: "rust",
  },
];

export const INITIAL_BOARD_ITEMS: BoardItem[] = [
  {
    id: "card-hargeisa-solar",
    column: "ideas",
    title: "Hargeisa Solar Search Funnel",
    description:
      "High-intent Google Search and Somali-language SEO landing funnel targeting commercial solar buyers across Hargeisa and Gabiley.",
    tags: ["SEO & Content"],
    colorSwatches: ["#0f172a", "#c2410c", "#e7e5e4"],
    comments: 4,
    ownerInitials: "KA",
    ownerColor: "navy",
    updatedAt: "2026-12-28T09:15:00Z",
    commentList: [
      {
        id: "c-101",
        author: "Khalid Abdi",
        initials: "KA",
        role: "Strategy Lead",
        text: "Keyword research complete — commercial solar inquiries grew 38% QoQ in Maroodi Jeex.",
        createdAt: "2026-12-27T14:20:00Z",
      },
      {
        id: "c-102",
        author: "Fadumo Muse",
        initials: "FM",
        role: "Growth Specialist",
        text: "Added bilingual call-to-action variants for WhatsApp lead capture.",
        createdAt: "2026-12-28T09:15:00Z",
      },
    ],
  },
  {
    id: "card-berbera-expo",
    column: "ideas",
    title: "Berbera Trade Expo Launch",
    description:
      "Multi-channel Meta and LinkedIn countdown campaign for exhibitor registrations and VIP buyer passes at Berbera Port corridor summit.",
    tags: ["Social Ads"],
    colorSwatches: ["#0f172a", "#c2410c", "#fafaf9"],
    comments: 2,
    ownerInitials: "FM",
    ownerColor: "rust",
    updatedAt: "2026-12-29T11:30:00Z",
    commentList: [
      {
        id: "c-201",
        author: "Fadumo Muse",
        initials: "FM",
        role: "Growth Specialist",
        text: "Drafted 3 carousel hooks highlighting regional logistics buyers.",
        createdAt: "2026-12-29T11:30:00Z",
      },
    ],
  },
  {
    id: "card-banadir-logistics",
    column: "in_design",
    title: "Banadir Logistics Client Portal",
    description:
      "Light glassmorphism shipment tracking portal with automated WhatsApp status updates and responsive customs document upload.",
    tags: ["Web UI/UX"],
    colorSwatches: ["#0f172a", "#c2410c", "#e7e5e4"],
    comments: 7,
    ownerInitials: "AH",
    ownerColor: "navy",
    updatedAt: "2026-12-30T08:05:00Z",
    commentList: [
      {
        id: "c-301",
        author: "Abdirahman Hassan",
        initials: "AH",
        role: "Lead UI/UX Designer",
        text: "Interactive wireframe ready for desktop and mobile breakpoints.",
        createdAt: "2026-12-29T16:40:00Z",
      },
      {
        id: "c-302",
        author: "Khalid Abdi",
        initials: "KA",
        role: "Strategy Lead",
        text: "Client loved the single-glance shipment status pill on mobile.",
        createdAt: "2026-12-30T08:05:00Z",
      },
    ],
  },
  {
    id: "card-mogadishu-roasters",
    column: "in_design",
    title: "Mogadishu Roasters Packaging",
    description:
      "Refreshed specialty coffee brand system, typographic hierarchy, retail pouch mockups, and launch social media toolkit.",
    tags: ["Brand Kit"],
    colorSwatches: ["#0f172a", "#c2410c", "#fafaf9"],
    comments: 5,
    ownerInitials: "SN",
    ownerColor: "rust",
    updatedAt: "2026-12-30T10:12:00Z",
    commentList: [
      {
        id: "c-401",
        author: "Sahra Nur",
        initials: "SN",
        role: "Brand Designer",
        text: "Warm off-white matte stock with burnt rust foil stamp passed print test.",
        createdAt: "2026-12-30T10:12:00Z",
      },
    ],
  },
  {
    id: "card-sanaag-telecom",
    column: "review",
    title: "Sanaag Telecom Fiber Q1",
    description:
      "Geo-targeted Google PPC and search extension suite promoting high-speed fiber installations across Ceerigaabo residential zones.",
    tags: ["Google PPC"],
    colorSwatches: ["#0f172a", "#c2410c", "#e7e5e4"],
    comments: 9,
    ownerInitials: "KA",
    ownerColor: "navy",
    updatedAt: "2026-12-30T15:00:00Z",
    commentList: [
      {
        id: "c-501",
        author: "Khalid Abdi",
        initials: "KA",
        role: "Strategy Lead",
        text: "Shared final ad copy deck and negative keyword list with Sanaag Telecom VP.",
        createdAt: "2026-12-30T15:00:00Z",
      },
    ],
  },
  {
    id: "card-fintech-summit",
    column: "live",
    title: "East Africa Fintech Summit",
    description:
      "Full-funnel event acquisition campaign delivering 1,420 registered founders and banking executives at 4.1x return on ad spend.",
    tags: ["Live Ads"],
    colorSwatches: ["#0f172a", "#c2410c", "#fafaf9"],
    comments: 12,
    ownerInitials: "FM",
    ownerColor: "rust",
    updatedAt: "2026-12-26T18:45:00Z",
    commentList: [
      {
        id: "c-601",
        author: "Fadumo Muse",
        initials: "FM",
        role: "Growth Specialist",
        text: "Retargeting sequence reduced cost-per-registration by 29% this week.",
        createdAt: "2026-12-26T18:45:00Z",
      },
    ],
  },
  {
    id: "card-garowe-storefront",
    column: "live",
    title: "Garowe Artisan Storefront",
    description:
      "Headless e-commerce experience with mobile-money checkout UX, Core Web Vitals score of 98, and live GA4 purchase attribution.",
    tags: ["E-Commerce"],
    colorSwatches: ["#0f172a", "#c2410c", "#e7e5e4"],
    comments: 6,
    ownerInitials: "AH",
    ownerColor: "navy",
    updatedAt: "2026-12-25T13:10:00Z",
    commentList: [
      {
        id: "c-701",
        author: "Abdirahman Hassan",
        initials: "AH",
        role: "Lead UI/UX Designer",
        text: "First-week mobile conversion rate hit 4.9%, beating the 3.5% benchmark.",
        createdAt: "2026-12-25T13:10:00Z",
      },
    ],
  },
];

export const SERVICES: ServiceCategory[] = [
  {
    number: "01",
    title: "Digital Marketing",
    summary:
      "Full-funnel acquisition strategies engineered to capture high-intent local search demand and scale measurable customer revenue.",
    deliverables: [
      "Search Engine Optimisation (SEO)",
      "Social Media Marketing",
      "Pay-Per-Click Advertising (PPC)",
      "Content Marketing",
      "Email Marketing",
    ],
    selectValue: "Digital Marketing & SEO",
    colSpan: "wide",
  },
  {
    number: "02",
    title: "Web Design & Development",
    summary:
      "Fast, accessible web platforms built for conversion and mobile reliability.",
    deliverables: [
      "Custom Web Apps",
      "UI/UX Design",
      "E-Commerce",
      "Speed Optimization",
    ],
    selectValue: "Web Design & Development",
    colSpan: "narrow",
  },
  {
    number: "03",
    title: "Brand Identity & Creative",
    summary:
      "Cohesive visual systems that command immediate trust across print and digital touchpoints.",
    deliverables: [
      "Logo Systems",
      "Visual Guidelines",
      "Social Media Kits",
      "Motion Ads",
    ],
    selectValue: "Brand Identity & Creative",
    colSpan: "narrow",
  },
  {
    number: "04",
    title: "Analytics & Growth",
    summary:
      "Turn raw traffic into clear executive decisions with clean attribution, funnel diagnostics, and automated reporting.",
    deliverables: [
      "Conversion Rate Optimization",
      "GA4 Setup",
      "Custom Reporting Dashboards",
    ],
    selectValue: "Analytics & Growth",
    colSpan: "wide",
  },
];

export const SERVICE_OPTIONS = SERVICES.map((s) => s.selectValue);

export const ANALYTICS_DATA: Record<AnalyticsTimeframe, AnalyticsSnapshot> = {
  "7D": {
    timeframe: "7D",
    trafficTotal: "12,480",
    conversionsTotal: "614",
    kpis: {
      activeCampaigns: "18",
      activeCampaignsSub: "Across 6 Somali regions",
      trafficGrowth: "+28%",
      trafficGrowthBadge: "+28%",
      conversionRate: "4.9%",
      adSpendRoi: "3.4x",
    },
    series: [
      { label: "Mon", traffic: 1380, conversions: 64 },
      { label: "Tue", traffic: 1590, conversions: 76 },
      { label: "Wed", traffic: 1480, conversions: 71 },
      { label: "Thu", traffic: 1790, conversions: 89 },
      { label: "Fri", traffic: 2040, conversions: 101 },
      { label: "Sat", traffic: 1960, conversions: 98 },
      { label: "Sun", traffic: 2240, conversions: 115 },
    ],
  },
  "30D": {
    timeframe: "30D",
    trafficTotal: "48,920",
    conversionsTotal: "2,348",
    kpis: {
      activeCampaigns: "18",
      activeCampaignsSub: "Across 6 Somali regions",
      trafficGrowth: "+42%",
      trafficGrowthBadge: "+42%",
      conversionRate: "4.8%",
      adSpendRoi: "3.6x",
    },
    series: [
      { label: "Week 1", traffic: 8420, conversions: 390 },
      { label: "Week 1.5", traffic: 10680, conversions: 495 },
      { label: "Week 2", traffic: 11420, conversions: 525 },
      { label: "Week 2.5", traffic: 13890, conversions: 650 },
      { label: "Week 3", traffic: 15640, conversions: 750 },
      { label: "Week 3.5", traffic: 17820, conversions: 860 },
      { label: "Week 4", traffic: 19840, conversions: 965 },
    ],
  },
  "90D": {
    timeframe: "90D",
    trafficTotal: "142,600",
    conversionsTotal: "6,845",
    kpis: {
      activeCampaigns: "18",
      activeCampaignsSub: "Across 6 Somali regions",
      trafficGrowth: "+64%",
      trafficGrowthBadge: "+64%",
      conversionRate: "4.8%",
      adSpendRoi: "3.8x",
    },
    series: [
      { label: "Month 1", traffic: 26400, conversions: 1180 },
      { label: "Mid M1", traffic: 31200, conversions: 1420 },
      { label: "Month 2", traffic: 38600, conversions: 1840 },
      { label: "Mid M2", traffic: 44100, conversions: 2110 },
      { label: "Month 3", traffic: 51800, conversions: 2490 },
      { label: "Current", traffic: 58900, conversions: 2895 },
    ],
  },
};

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Audit your current site, search footprint, and audience demand.",
  },
  {
    number: "02",
    title: "Strategy & Custom Board",
    description:
      "Map deliverables, brand direction, and sprint milestones together.",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "Launch high-speed web experiences and targeted ad campaigns.",
  },
  {
    number: "04",
    title: "Scale & Report",
    description: "Optimize conversion rates and share live ROI dashboards.",
  },
];

export const AGENCY_STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Active Clients" },
  { value: "3.8x", label: "Avg ROI" },
  { value: "5+", label: "Years Experience" },
];

export const SWATCH_PRESETS = [
  { label: "Brand Core", colors: ["#0f172a", "#c2410c", "#e7e5e4"] },
  { label: "Warm Editorial", colors: ["#0f172a", "#c2410c", "#fafaf9"] },
  { label: "Slate & Rust", colors: ["#1e293b", "#9a3412", "#eef0ff"] },
  { label: "Growth Signal", colors: ["#0f172a", "#15803d", "#ffede8"] },
];

export const AGENCY_CONTACT = {
  brand: "KHALID",
  subtitle: "DIGITAL MARKETING",
  subtitleFull: "DIGITAL MARKETING AGENCY",
  phoneDisplay: "+252 907 765 880",
  phoneHref: "tel:+252907765880",
  whatsappHref: "https://wa.me/252907765880",
  email: "hello@khaliddigital.com",
  location: "Ceerigaabo, Somalia",
  directionsHref:
    "https://www.google.com/maps/search/?api=1&query=Ceerigaabo,+Somalia",
};
