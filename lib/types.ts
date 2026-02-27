// Merchant vertical key
export type VerticalKey = "ecommerce" | "saas" | "marketplace";

// Optimized metrics for a merchant
export interface MerchantOptimized {
  authRateWithBoost: number;
  authRateWithRetries: number;
  fraudRateOptimized: number;
  falseDeclineRateOptimized: number;
  processingCostOptimized: number;
}

// Full merchant profile for a vertical
export interface MerchantProfile {
  name: string;
  icon: string;
  monthlyVolume: number;
  currentAuthRate: number;
  currentFraudRate: number;
  currentProcessingCost: number;
  falseDeclineRate: number;
  avgTransactionValue: number;
  customerLTV: number;
  optimized: MerchantOptimized;
}

// All merchant profiles keyed by vertical
export type MerchantProfiles = Record<VerticalKey, MerchantProfile>;

// Benchmark dimensions for a vertical
export interface BenchmarkDimensions {
  authRate: number;
  fraudRate: number;
  costEfficiency: number;
  recoveryRate: number;
}

// Benchmark data for a vertical
export interface BenchmarkData {
  topQuartile: BenchmarkDimensions;
  median: BenchmarkDimensions;
}

export type BenchmarksByVertical = Record<VerticalKey, BenchmarkData>;

// Single recommendation item
export interface Recommendation {
  action: string;
  impact: string;
  effort: "Low" | "Medium" | "High";
  why: string;
}

export type RecommendationsByVertical = Record<VerticalKey, Recommendation[]>;
