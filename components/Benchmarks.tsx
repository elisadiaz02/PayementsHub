"use client";

import { motion } from "framer-motion";
import type { MerchantProfile } from "@/lib/types";
import type { VerticalKey } from "@/lib/types";
import { benchmarks } from "@/data/benchmarks";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Derive "you" metrics for comparison (cost efficiency & recovery not in profile)
function getYouMetrics(profile: MerchantProfile) {
  const costRatio = profile.currentProcessingCost / profile.monthlyVolume;
  const costEfficiency = Math.max(0.5, 0.95 - costRatio * 8);
  const recoveryRate = 0.35 + profile.currentAuthRate * 0.15;
  return {
    authRate: profile.currentAuthRate,
    fraudPreventionRate: 1 - profile.currentFraudRate,
    costEfficiency,
    recoveryRate,
  };
}

const DIMENSION_LABELS: Record<string, string> = {
  authRate: "Auth rate",
  fraudPreventionRate: "Fraud prevention",
  costEfficiency: "Cost efficiency",
  recoveryRate: "Recovery rate",
};

const INSIGHT_CALLOUT: Record<VerticalKey, string> = {
  ecommerce:
    "Your authorization rate is in the bottom quartile for e-commerce businesses. The top performers recover 3x more from failed payments.",
  saas:
    "SaaS businesses with adaptive fraud scoring see far fewer false declines on renewals. Top quartile recovery rates are within reach.",
  marketplace:
    "Marketplace leaders use tiered risk and smart retries to lift auth rates. Your vertical's top performers recover significantly more from declines.",
};

interface BenchmarksProps {
  profile: MerchantProfile;
  vertical: VerticalKey;
  onBack?: () => void;
  onNext?: () => void;
}

export default function Benchmarks({
  profile,
  vertical,
  onBack,
  onNext,
}: BenchmarksProps) {
  const b = benchmarks[vertical];
  const you = getYouMetrics(profile);
  const data = [
    {
      dimension: "authRate",
      name: DIMENSION_LABELS.authRate,
      you: Math.round(you.authRate * 100),
      top: Math.round(b.topQuartile.authRate * 100),
      median: Math.round(b.median.authRate * 100),
    },
    {
      dimension: "fraudPreventionRate",
      name: DIMENSION_LABELS.fraudPreventionRate,
      you: Math.round(you.fraudPreventionRate * 100),
      top: Math.round((1 - b.topQuartile.fraudRate) * 100),
      median: Math.round((1 - b.median.fraudRate) * 100),
    },
    {
      dimension: "costEfficiency",
      name: DIMENSION_LABELS.costEfficiency,
      you: Math.round(you.costEfficiency * 100),
      top: Math.round(b.topQuartile.costEfficiency * 100),
      median: Math.round(b.median.costEfficiency * 100),
    },
    {
      dimension: "recoveryRate",
      name: DIMENSION_LABELS.recoveryRate,
      you: Math.round(you.recoveryRate * 100),
      top: Math.round(b.topQuartile.recoveryRate * 100),
      median: Math.round(b.median.recoveryRate * 100),
    },
  ];

  return (
    <section className="stripe-gradient min-h-screen px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {onBack && (
            <motion.button
              type="button"
              onClick={onBack}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              ← Back
            </motion.button>
          )}
          {onNext && (
            <motion.button
              type="button"
              onClick={onNext}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-[#4f46e5] hover:shadow"
            >
              Next →
            </motion.button>
          )}
        </div>

        <motion.h2
          className="mt-10 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          Here&apos;s how you stack up against similar businesses.
        </motion.h2>

        <motion.div
          className="mt-8 h-72 w-full sm:h-80"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={data}
              margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
            >
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} hide={false} />
              <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value: number | undefined) => [value != null ? `${value}%` : "", ""]}
                labelFormatter={(label) => label}
                contentStyle={{ borderRadius: 8 }}
              />
              <Legend
                wrapperStyle={{ fontSize: 12 }}
                formatter={(value) =>
                  value === "you"
                    ? "Your business"
                    : value === "top"
                      ? `Top quartile · ${profile.name}`
                      : "Median"
                }
              />
              <Bar dataKey="you" name="you" fill="#F59E0B" radius={[0, 6, 6, 0]} isAnimationActive animationBegin={0} />
              <Bar dataKey="top" name="top" fill="#10B981" radius={[0, 6, 6, 0]} isAnimationActive animationBegin={100} />
              <Bar dataKey="median" name="median" fill="#9CA3AF" radius={[0, 6, 6, 0]} isAnimationActive animationBegin={200} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          className="mt-6 rounded-2xl border border-border bg-card px-5 py-4 text-sm text-foreground shadow-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {INSIGHT_CALLOUT[vertical]}
        </motion.div>
      </div>
    </section>
  );
}
