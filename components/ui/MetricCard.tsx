"use client";

import AnimatedCounter from "./AnimatedCounter";

type MetricFormat = "currency" | "percent" | "number";

interface MetricCardProps {
  label: string;
  value: number;
  format?: MetricFormat;
  variant?: "default" | "authRate";
  ghostLabel?: string;
  /** When variant is authRate, show "▼ X pts below average" badge (e.g. 5.8) */
  gapBelowAverage?: number;
  decimals?: number;
  suffix?: string;
}

export default function MetricCard({
  label,
  value,
  format = "number",
  variant = "default",
  ghostLabel,
  gapBelowAverage,
  decimals = 1,
  suffix,
}: MetricCardProps) {
  return (
    <div
      className={`rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md ${
        variant === "authRate"
          ? "border-l-4 border-l-amber-500 border-border bg-card"
          : "border border-border"
      }`}
    >
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        <AnimatedCounter
          value={value}
          format={format}
          decimals={decimals}
        />
        {suffix && <span className="text-muted-foreground">{suffix}</span>}
      </p>
      {variant === "authRate" && gapBelowAverage != null && gapBelowAverage > 0 && (
        <p className="mt-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
          ▼ {gapBelowAverage.toFixed(1)} pts below average
        </p>
      )}
      {ghostLabel && variant !== "authRate" && (
        <p className="mt-2 text-xs text-muted-foreground">Industry average: {ghostLabel}</p>
      )}
      {variant === "authRate" && ghostLabel && gapBelowAverage == null && (
        <p className="mt-2 text-xs text-muted-foreground">Industry average: {ghostLabel}</p>
      )}
    </div>
  );
}
