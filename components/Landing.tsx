"use client";

import { motion } from "framer-motion";
import type { VerticalKey } from "@/lib/types";
import { merchants } from "@/data/merchants";

const VERTICALS: VerticalKey[] = ["ecommerce", "saas", "marketplace"];

const SUBTITLES: Record<VerticalKey, string> = {
  ecommerce: "Online retail store",
  saas: "Subscription software platform",
  marketplace: "Two-sided marketplace",
};

interface LandingProps {
  selectedVertical: VerticalKey | null;
  onSelectVertical: (key: VerticalKey) => void;
  onRunHealthCheck: () => void;
}

export default function Landing({
  selectedVertical,
  onSelectVertical,
  onRunHealthCheck,
}: LandingProps) {
  return (
    <section className="stripe-gradient-hero flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <motion.h1
          className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl sm:leading-[1.15]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Your payments are leaving money on the table. Let&apos;s find out how
          much.
        </motion.h1>
        <motion.p
          className="mt-5 text-lg text-muted-foreground sm:text-xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          Run a 60-second health check on your payment stack.
        </motion.p>

        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {VERTICALS.map((key) => {
            const profile = merchants[key];
            const isSelected = selectedVertical === key;
            return (
              <motion.button
                key={key}
                type="button"
                onClick={() => onSelectVertical(key)}
                className={`flex flex-col items-center gap-3 rounded-2xl border bg-card px-6 py-6 text-left shadow-sm transition-all duration-200 ${
                  isSelected
                    ? "border-primary border-2 shadow-md ring-4 ring-primary/10"
                    : "border-border hover:border-[#c1c9d2] hover:shadow-md"
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
              >
                <span className="text-3xl" aria-hidden>
                  {profile.icon}
                </span>
                <span className="font-semibold text-foreground">{profile.name}</span>
                <span className="text-sm text-muted-foreground">
                  {SUBTITLES[key]}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <button
            type="button"
            onClick={onRunHealthCheck}
            disabled={selectedVertical === null}
            className="rounded-full bg-primary px-8 py-3.5 text-base font-medium text-primary-foreground shadow-sm transition-all duration-200 hover:bg-[#4f46e5] hover:shadow disabled:cursor-not-allowed disabled:opacity-50"
          >
            Run My Health Check →
          </button>
          {selectedVertical === null && (
            <p className="mt-3 text-sm text-muted-foreground">
              Select a business type above first
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
