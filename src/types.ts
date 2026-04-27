
export type BrandId = 'algos' | 'aleph' | 'gut' | 'vita';

export interface Brand {
  id: BrandId;
  name: string;
  category: string;
  revenueMTD: number;
  targetPercent: number;
  conversionRate: number;
  repeatPurchaseRate: number;
  sentimentScore: number;
  revenueSparkline: { date: string; value: number }[];
  accentColor: string;
  trustSignals: {
    adverseEvent: 'green' | 'amber' | 'red';
    complaint: 'green' | 'amber' | 'red';
    compliance: 'green' | 'amber' | 'red';
  };
}

export interface FunnelStage {
  name: string;
  count: number;
  conversionFromPrior: number;
  delta: number;
}

export interface AudienceTier {
  name: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  count: number;
  growth: number;
  revenuePerUser: number;
  durability: number;
}

export interface PersonalizationRule {
  id: string;
  name: string;
  brandId: BrandId;
  audience: string;
  variant: string;
  lift: number;
  status: 'Active' | 'Paused' | 'Under Review';
  claimCorpus: string[];
  approvedBy: string;
  approvedAt: string;
  drifts?: { field: string; current: string; approved: string }[];
}

export interface SafetyEvent {
  id: string;
  brandId: BrandId;
  type: 'Adverse Event' | 'Complaint' | 'Regulatory';
  severity: number;
  date: string;
  description: string;
}

export interface ComplianceItem {
  id: string;
  type: 'Rule' | 'Email' | 'Social' | 'Landing' | 'Quiz';
  brandId: BrandId;
  queuedBy: string;
  queuedAt: string;
  flags: { type: 'red' | 'amber' | 'green'; text: string; location?: string }[];
}
