import type { BenchmarksByVertical } from "@/lib/types";

export const benchmarks: BenchmarksByVertical = {
  ecommerce: {
    topQuartile: {
      authRate: 0.951,
      fraudRate: 0.014,
      costEfficiency: 0.92,
      recoveryRate: 0.78,
    },
    median: {
      authRate: 0.912,
      fraudRate: 0.019,
      costEfficiency: 0.81,
      recoveryRate: 0.52,
    },
  },
  saas: {
    topQuartile: {
      authRate: 0.962,
      fraudRate: 0.009,
      costEfficiency: 0.94,
      recoveryRate: 0.81,
    },
    median: {
      authRate: 0.928,
      fraudRate: 0.013,
      costEfficiency: 0.85,
      recoveryRate: 0.58,
    },
  },
  marketplace: {
    topQuartile: {
      authRate: 0.938,
      fraudRate: 0.018,
      costEfficiency: 0.88,
      recoveryRate: 0.72,
    },
    median: {
      authRate: 0.895,
      fraudRate: 0.025,
      costEfficiency: 0.77,
      recoveryRate: 0.45,
    },
  },
};
