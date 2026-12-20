export type EvidenceType =
  | 'user_supplied'
  | 'vendor_reported'
  | 'editor_calculated'
  | 'third_party'
  | 'historical'
  | 'conflict'
  | 'unknown'
  | 'not_tested'
  | 'verified'
  | 'measured';

export interface BrandRecord {
  brandId: string;
  slug: string;
  displayOrder: number;
  name: string;
  tier: 'primary_recommended' | 'commercial_recommended' | 'other_listed';
  tierLabel: string;
  isCommercialRecommended: boolean;
  isHistorical: boolean;
  operationStatus: string;
  operationStatusLabel: string;
  canonicalPath: string;
  foundedYear: number | null;
  researchFocus: string;
  summary: string;
  oneLineThesis: string;
  audience: string;
  notRecommended: string;
  paymentMethods: string[];
  protocols: string[];
  routes: string[];
  clients: string[];
  deviceNote: string | null;
  refundNote: string | null;
  aiNote: string | null;
  streamingNote: string | null;
  couponCode: string | null;
  rawLinksInArchive: string[];
  affiliateEnabled: boolean;
  affiliateUrl: string | null;
  planCount: number;
  hasSpeedtestScreenshot: boolean;
  speedtestImageFile: string | null;
  hasHistoricalTextSpeed: boolean;
  evidenceType: EvidenceType;
  verificationStatus: string;
  reviewStatus: string;
  sourceId: string;
  sourceFile: string;
  sourceLineRange: string;
  updatedAt: string;
}

export interface PlanRecord {
  planId: string;
  versionId: string;
  brandId: string;
  brandName: string;
  brandOrder: number;
  isHistoricalBrand: boolean;
  isCommercialBrand: boolean;
  planName: string;
  billingCycle: string;
  billingMonths: number | null;
  priceRaw: string;
  priceAmount: number | null;
  currency: string;
  monthlyEquivalentPrice: number | null;
  quotaRaw: string;
  quotaGb: number | null;
  quotaUnit: string | null;
  isExactIntGb: boolean;
  resetRaw: string;
  isMonthlyReset: boolean;
  nominalPricePerGb: number | null;
  multiplier: number | null;
  deviceLimit: number | null;
  deviceLimitRaw: string | null;
  planType: 'regular' | 'custom' | 'limited' | 'free' | 'onetime' | 'historical';
  evidenceType: EvidenceType;
  verificationStatus: string;
  saleStatus: string;
  sourceId: string;
  sourceFile: string;
  sourceLine: number;
  rawCells: string[];
}

export type ComparisonRowStatus =
  | 'same'
  | 'different'
  | 'comparable'
  | 'conditional'
  | 'not_directly_comparable'
  | 'insufficient_evidence'
  | 'conflict'
  | 'historical';

export interface ComparisonRow {
  key: string;
  label: string;
  values: (string | null)[];
  status: ComparisonRowStatus;
  statusLabel: string;
  note?: string;
  isDifference: boolean;
  isPending: boolean;
}
