"use client";

import { motion } from "framer-motion";
import type { MerchantProfile } from "@/lib/types";
import type { VerticalKey } from "@/lib/types";
import {
  falseDeclineRevenue,
  lostTransactions,
} from "@/lib/calculations";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

// Vertical-specific Sarah vignette copy (transaction amount and context)
const SARAH_COPY: Record<
  VerticalKey,
  { intro: string; transaction: string; ltvLine: string }
> = {
  ecommerce: {
    intro:
      "Sarah found your annual plan after weeks of research. She clicked \"Subscribe,\" entered her card, and hit pay.",
    transaction: "$299 transaction",
    ltvLine: "You lost a customer with a projected",
  },
  saas: {
    intro:
      "Sarah is a team lead trying to upgrade her company's plan. She clicked \"Upgrade,\" entered the card, and hit pay.",
    transaction: "$2,400 annual enterprise license",
    ltvLine: "You lost a customer with a projected",
  },
  marketplace: {
    intro:
      "Sarah is a first-time buyer on your platform. She found what she needed, entered her card, and hit pay.",
    transaction: "transaction",
    ltvLine: "You lost a buyer - and the decline hurt seller trust and your platform's GMV. That customer had a projected",
  },
};

interface FalseDeclinesProps {
  profile: MerchantProfile;
  vertical: VerticalKey;
  onBack?: () => void;
  onNext?: () => void;
}

export default function FalseDeclines({
  profile,
  vertical,
  onBack,
  onNext,
}: FalseDeclinesProps) {
  const lostDollars = falseDeclineRevenue(profile);
  const lostCount = Math.round(lostTransactions(profile));
  const falseDeclinePct = (profile.falseDeclineRate * 100).toFixed(1);
  const copy = SARAH_COPY[vertical];
  const ltvFormatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(profile.customerLTV);

  return (
    <section className="stripe-gradient min-h-screen px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {onBack && (
            <motion.button
              type="button"
              onClick={onBack}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              ← Back
            </motion.button>
          )}
          {onNext && (
            <motion.button
              type="button"
              onClick={onNext}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-[#4f46e5] hover:shadow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Next →
            </motion.button>
          )}
        </div>

        {/* Part A: The Numbers */}
        <motion.h2
          className="mt-10 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          You&apos;re losing an estimated{" "}
          <span className="text-primary">
            <AnimatedCounter
              value={lostDollars}
              format="currency"
              decimals={0}
            />
            /month
          </span>{" "}
          to false declines.
        </motion.h2>

        <motion.div
          className="mt-6 space-y-2 text-muted-foreground"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <p>
            <span className="font-medium text-foreground">{falseDeclinePct}%</span>{" "}
            of your declines were likely legitimate customers.
          </p>
          <p>
            That&apos;s ~{" "}
            <span className="font-medium text-foreground">
              <AnimatedCounter
                value={lostCount}
                format="number"
                decimals={0}
              />
            </span>{" "}
            transactions per month where a real customer tried to pay you - and
            couldn&apos;t.
          </p>
        </motion.div>

        {/* Part B: Sarah's Story */}
        <motion.div
          className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <h3 className="text-lg font-semibold text-foreground">Meet Sarah.</h3>
          <p className="mt-3 text-card-foreground/90">{copy.intro}</p>
          <p className="mt-2 font-medium text-foreground">Declined.</p>
          <p className="mt-2 text-card-foreground/90">
            Her card was fine - she&apos;d just used it for coffee. But your
            fraud system flagged her because she was traveling for work and her
            IP didn&apos;t match her billing address.
          </p>
          <p className="mt-2 text-card-foreground/90">
            Sarah didn&apos;t try again. She went with a competitor.
          </p>
          <p className="mt-4 font-semibold text-foreground">
            You didn&apos;t just lose a {copy.transaction}. {copy.ltvLine}{" "}
            <span className="text-primary">{ltvFormatted} LTV</span>.
          </p>
        </motion.div>

        <motion.p
          className="mt-8 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Every false decline has a Sarah. Let&apos;s see how to bring them back.
        </motion.p>
      </div>
    </section>
  );
}
