// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import { motion } from "framer-motion";
import { Activity, BarChart3, ShieldCheck, Sparkles } from "lucide-react";

import { cn } from "~/lib/utils";

const metrics = [
  { label: "Market pulse", value: "LIVE", icon: Activity },
  { label: "Signal quality", value: "92%", icon: BarChart3 },
  { label: "Risk guard", value: "ON", icon: ShieldCheck },
];

export function Welcome({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn("relative flex flex-col items-center", className)}
      style={{ transition: "all 0.2s ease-out" }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="border-brand/20 bg-background/85 relative mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium shadow-sm">
        <Sparkles className="text-brand h-4 w-4" />
        AI-powered trading research cockpit
      </div>
      <h3 className="relative mb-4 text-center text-4xl font-semibold tracking-tight md:text-5xl">
        Make smarter market moves with{" "}
        <span className="from-brand bg-gradient-to-r via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
          AITRADING
        </span>
      </h3>
      <div className="text-muted-foreground relative max-w-3xl px-4 text-center text-lg leading-8">
        Turn market questions into structured research, risk-aware scenarios,
        and actionable trading briefs with an AI workflow designed for speed and
        clarity.
      </div>
      <div className="relative mt-8 grid w-full max-w-3xl grid-cols-1 gap-3 px-4 sm:grid-cols-3">
        {metrics.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="border-border/60 bg-card/90 rounded-2xl border px-4 py-3 shadow-sm"
          >
            <div className="text-muted-foreground flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
              <Icon className="text-brand h-4 w-4" />
              {label}
            </div>
            <div className="mt-2 text-2xl font-semibold tracking-tight">
              {value}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
