"use client";

import { motion } from "framer-motion";

const SKILL_CARDS = [
  { section: "MEASURING WHAT MATTERS", title: "Measuring What Matters", description: "I've built analytics strategies for 400K+ users and presented ROI to C-suite stakeholders through quarterly business reviews." },
  { section: "FINDING THE HIDDEN FRICTION", title: "Finding the Hidden Friction", description: "I identify optimization opportunities through usage pattern analysis and customer journey mapping - 72 found and prioritized at my current role." },
  { section: "TRANSLATING AI INTO VALUE", title: "Translating AI into Value", description: "From Claude API to Microsoft Copilot to Dynamics 365, I translate complex AI/ML capabilities into business outcomes people can act on." },
  { section: "ROADMAPS THAT SHIP", title: "Roadmaps That Ship", description: "I build and execute product roadmaps that prioritize impact - from a $2M digital platform to 30+ government digital migrations." },
];

interface RevealProps {
  onBack?: () => void;
}

export default function Reveal({ onBack }: RevealProps) {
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
          >
            ← Back
          </motion.button>
        )}

        {/* Part A: Transition */}
        <motion.div
          className="border-t border-border pt-12"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-lg font-medium text-muted-foreground">
            This experience wasn&apos;t just a demo.
          </p>
          <p className="mt-4 text-xl tracking-tight text-foreground sm:text-2xl">
            It&apos;s how I think about product: start with the user&apos;s pain,
            quantify what they&apos;re losing, show them the path forward in
            language they understand, and make the complex feel simple.
          </p>
        </motion.div>

        {/* Part B: Skill mapping - evocative labels, no step numbers, purple left border */}
        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2"
          initial="hidden"
          animate="show"
          variants={{
            show: { transition: { staggerChildren: 0.08 } },
            hidden: {},
          }}
        >
          {SKILL_CARDS.map((card) => (
            <motion.div
              key={card.title}
              className="rounded-2xl border border-border border-l-4 border-l-primary bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-xs font-medium uppercase tracking-wider text-primary">
                {card.section}
              </p>
              <h3 className="mt-2 font-semibold tracking-tight text-foreground">{card.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{card.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Part C: About & links - name as heading */}
        <motion.div
          className="mt-16 rounded-2xl border border-border bg-card p-8 shadow-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">Elisa Diaz</h2>
          <p className="text-muted-foreground leading-relaxed">
            Product Manager who&apos;s spent her career making complex products feel simple.
            I&apos;ve shipped enterprise AI at scale, built platforms from zero to launch,
            and led cross-functional teams across healthcare, government, finance, and SaaS.
            I&apos;m exploring what&apos;s next in payments, AI, and product.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/elisa-diaz-508a12bb/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-[#4f46e5] hover:shadow"
            >
              LinkedIn
            </a>
            <a
              href="mailto:elisadiazlop@gmail.com"
              className="rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Email
            </a>
            <a
              href="/Elisa-Diaz-Resume-Feb2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Resume
            </a>
          </div>
        </motion.div>

        <motion.p
          className="mt-12 pb-8 text-center text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Built with Next.js, Tailwind, and genuine curiosity about payments.
        </motion.p>
      </div>
    </section>
  );
}
