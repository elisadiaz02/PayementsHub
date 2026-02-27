"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { MerchantProfile } from "@/lib/types";
import Toggle from "@/components/ui/Toggle";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import {
  recoveredRevenueBoost,
  recoveredRevenueFraudCalibration,
  totalRecoverableMonthly,
} from "@/lib/calculations";

interface OptimizerProps {
  profile: MerchantProfile;
  onBack?: () => void;
  onNext?: () => void;
}

/** Bar with optional ghost segment showing recoverable gap to target */
function AuthBar({
  value,
  target,
  showGhost,
}: {
  value: number;
  target?: number;
  showGhost?: boolean;
}) {
  const pct = Math.round(value * 100);
  const targetPct = target != null ? Math.round(target * 100) : null;
  const ghostPct = showGhost && targetPct != null && targetPct > pct ? targetPct - pct : 0;

  return (
    <div className="h-8 w-full overflow-hidden rounded-lg bg-secondary">
      <div className="flex h-full w-full">
        <motion.div
          className="h-full rounded-l-lg bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        {ghostPct > 0 && (
          <motion.div
            className="h-full border-r-2 border-dashed border-amber-300/80 bg-amber-50/60"
            initial={{ width: 0 }}
            animate={{ width: `${ghostPct}%` }}
            transition={{ duration: 0.5, delay: 0.3 }}
            title="recoverable"
          />
        )}
      </div>
    </div>
  );
}

export default function Optimizer({ profile, onBack, onNext }: OptimizerProps) {
  const [authBoostOn, setAuthBoostOn] = useState(false);
  const [fraudOn, setFraudOn] = useState(false);

  const authRateDisplay = authBoostOn
    ? profile.optimized.authRateWithBoost
    : profile.currentAuthRate;
  const authRecovered = recoveredRevenueBoost(profile);
  const fraudRecovered = recoveredRevenueFraudCalibration(profile);
  const totalRecovered = totalRecoverableMonthly(profile);
  const bothOn = authBoostOn && fraudOn;
  const combinedRevenue = totalRecovered + (fraudOn ? fraudRecovered : 0);
  const combinedAuthRate = authBoostOn
    ? profile.optimized.authRateWithRetries
    : profile.currentAuthRate;
  const combinedFraudRate = fraudOn
    ? profile.optimized.fraudRateOptimized
    : profile.currentFraudRate;

  return (
    <section className="stripe-gradient min-h-screen px-6 pb-8 pt-16">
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
          What If You Turned It On?
        </motion.h2>

        {/* Toggle 1: Authorization Boost */}
        <motion.div
          className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-foreground">
                Smart Authorization Routing
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Automatically retry declined payments through alternative
                networks and optimized pathways.
              </p>
            </div>
            <Toggle
              checked={authBoostOn}
              onCheckedChange={setAuthBoostOn}
              label={authBoostOn ? "On" : "Off"}
            />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Authorization rate</span>
              <span className="font-medium text-foreground">
                <AnimatedCounter
                  value={authRateDisplay}
                  format="percent"
                  decimals={1}
                />
                {!authBoostOn && profile.optimized.authRateWithBoost > profile.currentAuthRate && (
                  <span className="ml-1 text-xs text-muted-foreground">
                    → {(profile.optimized.authRateWithBoost * 100).toFixed(1)}%
                  </span>
                )}
              </span>
            </div>
            <AuthBar
              value={authRateDisplay}
              target={profile.optimized.authRateWithBoost}
              showGhost={!authBoostOn}
            />
          </div>
          {authBoostOn && (
            <motion.p
              className="mt-3 text-sm font-medium text-emerald-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              +<AnimatedCounter value={authRecovered} format="currency" decimals={0} /> recovered/mo
            </motion.p>
          )}
        </motion.div>

        {/* Toggle 2: Adaptive Fraud */}
        <motion.div
          className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-foreground">
                Intelligent Fraud Calibration
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                ML-powered risk scoring that adapts to your business patterns -
                block fraud without blocking customers.
              </p>
            </div>
            <Toggle
              checked={fraudOn}
              onCheckedChange={setFraudOn}
              label={fraudOn ? "On" : "Off"}
            />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Fraud rate</span>
                <span className="font-medium text-foreground">
                  <AnimatedCounter
                    value={
                      fraudOn
                        ? profile.optimized.fraudRateOptimized
                        : profile.currentFraudRate
                    }
                    format="percent"
                    decimals={2}
                  />
                </span>
              </div>
              <AuthBar
                value={
                  fraudOn
                    ? profile.optimized.fraudRateOptimized
                    : profile.currentFraudRate
                }
              />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">False decline rate</span>
                <span className="font-medium text-foreground">
                  <AnimatedCounter
                    value={
                      fraudOn
                        ? profile.optimized.falseDeclineRateOptimized
                        : profile.falseDeclineRate
                    }
                    format="percent"
                    decimals={2}
                  />
                  {!fraudOn && profile.optimized.falseDeclineRateOptimized < profile.falseDeclineRate && (
                    <span className="ml-1 text-xs text-muted-foreground">
                      → {(profile.optimized.falseDeclineRateOptimized * 100).toFixed(1)}%
                    </span>
                  )}
                </span>
              </div>
              <AuthBar
                value={
                  fraudOn
                    ? profile.optimized.falseDeclineRateOptimized
                    : profile.falseDeclineRate
                }
                target={profile.optimized.falseDeclineRateOptimized}
                showGhost={!fraudOn}
              />
            </div>
          </div>
          {fraudOn && (
            <motion.p
              className="mt-3 text-sm font-medium text-emerald-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              +<AnimatedCounter value={fraudRecovered} format="currency" decimals={0} /> recovered/mo
            </motion.p>
          )}
        </motion.div>

        {/* Prompt when both OFF */}
        {!bothOn && (
          <p className="mt-6 text-center text-sm italic text-muted-foreground">
            Toggle both on to see the combined impact ↑
          </p>
        )}

        {/* Combined Impact Summary - 3-column grid, gradient, animate in */}
        <AnimatePresence>
          {bothOn && (
            <motion.div
              className="mt-8 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="text-lg font-semibold text-foreground">Combined Impact</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">Authorization Rate</p>
                  <p className="mt-0.5 text-xl font-bold text-foreground sm:text-2xl">
                    {(profile.currentAuthRate * 100).toFixed(1)}% →{" "}
                    <AnimatedCounter value={combinedAuthRate} format="percent" decimals={1} />
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Revenue Recovered</p>
                  <p className="mt-0.5 text-xl font-bold text-emerald-600 sm:text-2xl">
                    +<AnimatedCounter value={combinedRevenue} format="currency" decimals={0} />/mo
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fraud Rate</p>
                  <p className="mt-0.5 text-xl font-bold text-foreground sm:text-2xl">
                    {(profile.currentFraudRate * 100).toFixed(1)}% →{" "}
                    <AnimatedCounter value={combinedFraudRate} format="percent" decimals={1} /> ✓
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm italic text-muted-foreground">
                Better fraud detection doesn&apos;t mean more friction. It means smarter decisions.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
