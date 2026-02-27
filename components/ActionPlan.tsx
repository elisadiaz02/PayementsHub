"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { VerticalKey } from "@/lib/types";
import type { Recommendation } from "@/lib/types";
import { recommendations } from "@/data/recommendations";

interface ActionPlanProps {
  vertical: VerticalKey;
  onBack?: () => void;
  onNext?: () => void;
}

function RecommendationCard({ rec, index }: { rec: Recommendation; index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
    >
      <div className="flex items-start gap-3">
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-primary/30 bg-primary/10 text-sm font-medium text-primary"
          aria-hidden
        >
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-foreground">{rec.action}</h3>
          <p className="mt-1 text-sm font-medium text-emerald-600">{rec.impact}</p>
          <span
            className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
              rec.effort === "Low"
                ? "bg-emerald-100 text-emerald-800"
                : rec.effort === "Medium"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-rose-100 text-rose-800"
            }`}
          >
            {rec.effort} effort
          </span>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-3 flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/90"
          >
            {expanded ? "Hide details " : "Why this works "}
            <motion.span
              className="inline-block"
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▼
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.p
                className="mt-2 text-sm text-muted-foreground pl-12"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {rec.why}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function ActionPlan({
  vertical,
  onBack,
  onNext,
}: ActionPlanProps) {
  const recs = recommendations[vertical];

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
          3 things you can do this week.
        </motion.h2>

        <div className="mt-10 space-y-5">
          {recs.map((rec, i) => (
            <RecommendationCard key={rec.action} rec={rec} index={i} />
          ))}
        </div>

        <motion.div
          className="mt-8 rounded-2xl border border-border bg-secondary/50 px-5 py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-muted-foreground">
            Combined estimated impact: implement the steps above to capture the
            upside from your health check.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
