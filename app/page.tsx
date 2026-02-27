"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { VerticalKey } from "@/lib/types";
import Landing from "@/components/Landing";
import Dashboard from "@/components/Dashboard";
import FalseDeclines from "@/components/FalseDeclines";
import Optimizer from "@/components/Optimizer";
import Benchmarks from "@/components/Benchmarks";
import ActionPlan from "@/components/ActionPlan";
import Reveal from "@/components/Reveal";
import { merchants } from "@/data/merchants";

export type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export default function Home() {
  const [step, setStep] = useState<Step>(0);
  const [selectedVertical, setSelectedVertical] =
    useState<VerticalKey | null>(null);

  const handleRunHealthCheck = () => {
    if (selectedVertical) setStep(1);
  };

  const profile = selectedVertical ? merchants[selectedVertical] : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Progress bar when in flow (steps 1-6) */}
      {step >= 1 && step <= 6 && (
        <div className="h-1 w-full bg-secondary">
          <motion.div
            className="h-1 bg-primary"
            initial={false}
            animate={{ width: `${(step / 6) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}
      {step === 0 && (
        <Landing
          selectedVertical={selectedVertical}
          onSelectVertical={setSelectedVertical}
          onRunHealthCheck={handleRunHealthCheck}
        />
      )}
      {step === 1 && profile && selectedVertical && (
        <Dashboard
          profile={profile}
          onBack={() => setStep(0)}
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && profile && selectedVertical && (
        <FalseDeclines
          profile={profile}
          vertical={selectedVertical}
          onBack={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )}
      {step === 3 && profile && selectedVertical && (
        <Optimizer
          profile={profile}
          onBack={() => setStep(2)}
          onNext={() => setStep(4)}
        />
      )}
      {step === 4 && profile && selectedVertical && (
        <Benchmarks
          profile={profile}
          vertical={selectedVertical}
          onBack={() => setStep(3)}
          onNext={() => setStep(5)}
        />
      )}
      {step === 5 && selectedVertical && (
        <ActionPlan
          vertical={selectedVertical}
          onBack={() => setStep(4)}
          onNext={() => setStep(6)}
        />
      )}
      {step === 6 && (
        <Reveal onBack={() => setStep(5)} />
      )}
    </div>
  );
}
