// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

import Link from "next/link";

export function Logo() {
  return (
    <Link
      className="group flex items-center gap-2 font-semibold tracking-tight opacity-90 transition-opacity duration-300 hover:opacity-100"
      href="/"
    >
      <span className="from-brand flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br to-emerald-400 text-xs text-white shadow-sm">
        AI
      </span>
      <span>AITRADING</span>
    </Link>
  );
}
