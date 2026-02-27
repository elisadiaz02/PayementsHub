"use client";

import * as React from "react";
import { motion } from "framer-motion";

interface ToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
}

export default function Toggle({
  checked,
  onCheckedChange,
  label,
  disabled = false,
}: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className="flex items-center gap-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <motion.span
        className={`relative inline-flex h-7 w-12 shrink-0 rounded-full ${
          checked ? "bg-primary" : "bg-secondary"
        }`}
        initial={false}
        animate={{
          backgroundColor: checked ? "var(--primary)" : "var(--secondary)",
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.span
          className="absolute top-1 left-1 h-5 w-5 rounded-full bg-card shadow-sm"
          initial={false}
          animate={{ x: checked ? 20 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        />
      </motion.span>
      <span className="text-sm font-medium text-secondary-foreground">{label}</span>
    </button>
  );
}
