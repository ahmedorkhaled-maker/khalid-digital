export type QuoteStatus = "new" | "contacted" | "converted";

export interface QuoteLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  selectedService: string;
  notes?: string;
  status: QuoteStatus;
  createdAt: string;
}

export type BoardColumnId = "ideas" | "in_design" | "review" | "live";

export interface BoardComment {
  id: string;
  author: string;
  initials: string;
  role: string;
  text: string;
  createdAt: string;
}

export interface BoardItem {
  id: string;
  column: BoardColumnId;
  title: string;
  description: string;
  tags: string[];
  colorSwatches?: string[];
  comments: number;
  commentList?: BoardComment[];
  ownerInitials?: string;
  ownerColor?: "navy" | "rust";
  updatedAt: string;
}

export interface ServiceCategory {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  selectValue: string;
  colSpan: "wide" | "narrow";
}

export type AnalyticsTimeframe = "7D" | "30D" | "90D";

export interface AnalyticsPoint {
  label: string;
  traffic: number;
  conversions: number;
}

export interface AnalyticsSnapshot {
  timeframe: AnalyticsTimeframe;
  trafficTotal: string;
  conversionsTotal: string;
  kpis: {
    activeCampaigns: string;
    activeCampaignsSub: string;
    trafficGrowth: string;
    trafficGrowthBadge: string;
    conversionRate: string;
    adSpendRoi: string;
  };
  series: AnalyticsPoint[];
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}
