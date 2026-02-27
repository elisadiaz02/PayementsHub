"use client";

import { motion } from "framer-motion";
import type { MerchantProfile } from "@/lib/types";
import MetricCard from "@/components/ui/MetricCard";

interface DashboardProps {
  profile: MerchantProfile;
  onBack?: () => void;
  onNext?: () => void;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const INDUSTRY_AVG_AUTH = 0.92;

export default function Dashboard({ profile, onBack, onNext }: DashboardProps) {
  const authGapPts = (INDUSTRY_AVG_AUTH - profile.currentAuthRate) * 100;
  return (
    <section className="stripe-gradient min-h-screen px-6 py-16">
      <div className="mx-auto max-w-4xl">
        {onBack && (
          <motion.button
            type="button"
            onClick={onBack}
            className="mb-10 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            ← Back
          </motion.button>
        )}

        <motion.h2
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          Your Payments at a Glance
        </motion.h2>

        <motion.div
          className="mt-10 grid gap-5 sm:grid-cols-2"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item}>
            <MetricCard
              label="Monthly Volume"
              value={profile.monthlyVolume}
              format="currency"
              decimals={0}
            />
          </motion.div>
          <motion.div variants={item}>
            <MetricCard
              label="Authorization Rate"
              value={profile.currentAuthRate}
              format="percent"
              variant="authRate"
              ghostLabel="~92%"
              gapBelowAverage={authGapPts > 0 ? authGapPts : undefined}
            />
          </motion.div>
          <motion.div variants={item}>
            <MetricCard
              label="Fraud Rate"
              value={profile.currentFraudRate}
              format="percent"
            />
          </motion.div>
          <motion.div variants={item}>
            <MetricCard
              label="Processing Cost"
              value={profile.currentProcessingCost}
              format="currency"
              decimals={0}
              suffix="/mo"
            />
          </motion.div>
        </motion.div>

        <motion.p
          className="mt-10 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Let&apos;s look at what&apos;s behind that authorization rate.
        </motion.p>

        {onNext && (
          <motion.div
            className="mt-10 flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <button
              type="button"
              onClick={onNext}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-[#4f46e5] hover:shadow"
            >
              Next →
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
