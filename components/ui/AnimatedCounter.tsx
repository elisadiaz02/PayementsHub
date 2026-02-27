"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  format?: "currency" | "percent" | "number";
  duration?: number;
  decimals?: number;
}

function formatValue(
  value: number,
  format: "currency" | "percent" | "number",
  decimals: number
): string {
  switch (format) {
    case "currency":
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(value);
    case "percent":
      return `${(value * 100).toFixed(decimals)}%`;
    default:
      return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(value);
  }
}

export default function AnimatedCounter({
  value,
  format = "number",
  duration = 0.5,
  decimals = 1,
}: AnimatedCounterProps) {
  const spring = useSpring(0, { stiffness: 75, damping: 25 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => setDisplayValue(v));
    return () => unsub();
  }, [spring]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {formatValue(displayValue, format, decimals)}
    </motion.span>
  );
}
