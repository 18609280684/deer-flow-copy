// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import { motion } from "framer-motion";

import { cn } from "~/lib/utils";

import { Welcome } from "./welcome";

const questions = [
  "Analyze today's BTC trend and summarize bullish vs bearish signals.",
  "Build a risk-aware trading plan for NVDA around the next earnings catalyst.",
  "Compare SPY, QQQ, and IWM momentum over multiple timeframes.",
  "Create a watchlist for high-liquidity AI stocks with entry and invalidation levels.",
];
export function ConversationStarter({
  className,
  onSend,
}: {
  className?: string;
  onSend?: (message: string) => void;
}) {
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
        <Welcome className="pointer-events-auto mb-15 w-[75%] -translate-y-24" />
      </div>
      <ul className="flex flex-wrap">
        {questions.map((question, index) => (
          <motion.li
            key={question}
            className="flex w-1/2 shrink-0 p-2 active:scale-[1.02]"
            style={{ transition: "all 0.2s ease-out" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.2,
              delay: index * 0.1 + 0.5,
              ease: "easeOut",
            }}
          >
            <div
              className="group border-border/60 bg-card/90 text-muted-foreground hover:border-brand/40 hover:text-foreground relative min-h-24 cursor-pointer overflow-hidden rounded-2xl border px-4 py-4 opacity-90 shadow-sm transition-colors duration-200 hover:opacity-100"
              onClick={() => {
                onSend?.(question);
              }}
            >
              <span className="relative">{question}</span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
