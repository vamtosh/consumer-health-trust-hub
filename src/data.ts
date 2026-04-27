import { Brand, BrandId, FunnelStage, AudienceTier, PersonalizationRule, SafetyEvent, ComplianceItem } from './types';

// Deterministic random number generator seeded with 1899
class SeededRandom {
  private seed: number;
  constructor(seed: number) {
    this.seed = seed;
  }
  next() {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }
  range(min: number, max: number) {
    return min + this.next() * (max - min);
  }
  int(min: number, max: number) {
    return Math.floor(this.range(min, max));
  }
}

const rng = new SeededRandom(1899);

export const BRANDS: Brand[] = [
  {
    id: 'algos',
    name: 'AlgosRelief',
    category: 'Pain Relief',
    revenueMTD: 7850000,
    targetPercent: 94,
    conversionRate: 2.1,
    repeatPurchaseRate: 24,
    sentimentScore: 4.2,
    accentColor: '#E07856', // Terracotta
    revenueSparkline: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-03-${i + 1}`,
      value: 200000 + rng.int(-20000, 30000),
    })),
    trustSignals: { adverseEvent: 'green', complaint: 'green', compliance: 'amber' },
  },
  {
    id: 'aleph',
    name: 'AlephSleep',
    category: 'Sleep Aid',
    revenueMTD: 5330000,
    targetPercent: 108,
    conversionRate: 4.8,
    repeatPurchaseRate: 45,
    sentimentScore: 4.7,
    accentColor: '#3F51B5', // Indigo
    revenueSparkline: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-03-${i + 1}`,
      value: 150000 + rng.int(0, 50000),
    })),
    trustSignals: { adverseEvent: 'green', complaint: 'green', compliance: 'green' },
  },
  {
    id: 'gut',
    name: 'GutHarmony',
    category: 'Digestive Health',
    revenueMTD: 3900000,
    targetPercent: 88,
    conversionRate: 3.2,
    repeatPurchaseRate: 38,
    sentimentScore: 4.5,
    accentColor: '#7A9B8A', // Moss Green
    revenueSparkline: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-03-${i + 1}`,
      value: 120000 + rng.int(-10000, 20000),
    })),
    trustSignals: { adverseEvent: 'red', complaint: 'amber', compliance: 'green' },
  },
  {
    id: 'vita',
    name: 'VitaCore',
    category: 'Multivitamin',
    revenueMTD: 2600000,
    targetPercent: 101,
    conversionRate: 2.8,
    repeatPurchaseRate: 32,
    sentimentScore: 4.1,
    accentColor: '#FBC02D', // Marigold
    revenueSparkline: Array.from({ length: 30 }, (_, i) => ({
      date: `2024-03-${i + 1}`,
      value: 80000 + rng.int(-5000, 10000),
    })),
    trustSignals: { adverseEvent: 'green', complaint: 'green', compliance: 'green' },
  },
];

export const FUNNEL_DATA: Record<BrandId | 'all', FunnelStage[]> = {
  all: [
    { name: 'Awareness Reach', count: 2400000, conversionFromPrior: 100, delta: 4.2 },
    { name: 'Quiz Started', count: 288000, conversionFromPrior: 12, delta: -1.5 },
    { name: 'Quiz Completed', count: 184320, conversionFromPrior: 64, delta: 2.1 },
    { name: 'Recommendation Viewed', count: 162201, conversionFromPrior: 88, delta: 0.8 },
    { name: 'Add to Cart', count: 66502, conversionFromPrior: 41, delta: 5.4 },
    { name: 'Checkout Started', count: 47881, conversionFromPrior: 72, delta: -0.4 },
    { name: 'Purchase Completed', count: 33995, conversionFromPrior: 71, delta: 3.2 },
  ],
  algos: [], aleph: [], gut: [], vita: [] // Simplified for now
};

export const AUDIENCE_TIERS: AudienceTier[] = [
  { name: 'Bronze', count: 1400000, growth: 4.2, revenuePerUser: 12, durability: 72 },
  { name: 'Silver', count: 420000, growth: 8.5, revenuePerUser: 45, durability: 81 },
  { name: 'Gold', count: 140000, growth: 12.1, revenuePerUser: 130, durability: 89 },
  { name: 'Platinum', count: 28000, growth: 15.4, revenuePerUser: 420, durability: 94 },
];

export const PERSONALIZATION_RULES: PersonalizationRule[] = [
  {
    id: 'PR-184',
    name: 'Pain-Free Sleep Cross-Sell',
    brandId: 'algos',
    audience: 'Lapsed AlgosRelief with Sleep Interest',
    variant: 'Variant B: Nighttime Recovery focus',
    lift: 18.4,
    status: 'Under Review',
    claimCorpus: ['fast-absorbing', 'prolonged relief', 'gentle on stomach'],
    approvedBy: 'Sarah Compliance',
    approvedAt: '2024-02-15',
    drifts: [
      { field: 'Headline', current: 'Fast-acting relief for deep sleep', approved: 'Fast-absorbing formula for night recovery' },
      { field: 'Benefit', current: 'Ensures 8 hours of uninterrupted rest', approved: 'Supports natural sleep cycles' }
    ]
  },
  ...Array.from({ length: 19 }, (_, i) => ({
    id: `PR-${185 + i}`,
    name: ['Morning Energy Boost', 'Daily Digestive Ritual', 'Restful Night Protocol', 'Immune Support Pack'][i % 4],
    brandId: (['algos', 'aleph', 'gut', 'vita'][i % 4]) as BrandId,
    audience: 'High Value Repeat Customers',
    variant: `Creative V${rng.int(1, 5)}`,
    lift: rng.range(2, 16),
    status: 'Active' as const,
    claimCorpus: ['approved term A', 'approved term B'],
    approvedBy: 'Admin',
    approvedAt: '2024-01-10'
  }))
];

export const SAFETY_EVENTS: SafetyEvent[] = [
  { id: 'SE-001', brandId: 'gut', type: 'Adverse Event', severity: 4, date: '2024-03-24', description: 'Urticaria reported after 3 days use' },
  { id: 'SE-002', brandId: 'gut', type: 'Adverse Event', severity: 3, date: '2024-03-22', description: 'Mild swelling' },
  { id: 'SE-003', brandId: 'gut', type: 'Adverse Event', severity: 5, date: '2024-03-20', description: 'Severe allergic reaction' },
  { id: 'SE-004', brandId: 'algos', type: 'Complaint', severity: 2, date: '2024-03-15', description: 'Packaging damaged' },
  { id: 'SE-005', brandId: 'aleph', type: 'Regulatory', severity: 4, date: '2024-03-10', description: 'BfArM labeling request' },
];

export const COMPLIANCE_QUEUE: ComplianceItem[] = [
  {
    id: 'PR-184',
    type: 'Rule',
    brandId: 'algos',
    queuedBy: 'Automated Monitor',
    queuedAt: '2024-03-26 14:22',
    flags: [
      { type: 'red', text: 'Unapproved claim: "Fast-acting" used instead of "Fast-absorbing"', location: 'Headline' },
      { type: 'amber', text: 'Duration claim "8 hours" exceeds approved clinical bounds', location: 'Body Copy' },
      { type: 'green', text: 'Safety footnote correctly included', location: 'Footer' }
    ]
  },
  {
    id: 'EM-202',
    type: 'Email',
    brandId: 'aleph',
    queuedBy: 'Marketing Lead',
    queuedAt: '2024-03-27 09:00',
    flags: [{ type: 'green', text: 'All claims within corpus' }]
  }
];

export const PORTFOLIO_KPIS = {
  revenueMTD: 19680000,
  conversionRate: 3.4,
  repeatPurchaseRate: 35.8,
  adverseEventIndex: 2.1
};
