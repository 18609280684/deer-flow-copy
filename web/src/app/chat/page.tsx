// Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
// SPDX-License-Identifier: MIT

"use client";

import { GithubOutlined } from "@ant-design/icons";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Suspense } from "react";

import { Button } from "~/components/ui/button";

import { Logo } from "../../components/deer-flow/logo";
import { ThemeToggle } from "../../components/deer-flow/theme-toggle";
import { Tooltip } from "../../components/deer-flow/tooltip";
import { SettingsDialog } from "../settings/dialogs/settings-dialog";

const Main = dynamic(() => import("./main"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      Loading AITRADING...
    </div>
  ),
});

export default function HomePage() {
  return (
    <div className="from-background via-background relative flex h-screen w-screen justify-center overflow-hidden overscroll-none bg-[radial-gradient(circle_at_top_left,rgba(0,122,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.10),transparent_32%)]">
      <header className="border-border/60 bg-background/90 fixed top-3 left-1/2 z-30 flex h-12 w-[min(calc(100%-2rem),1120px)] -translate-x-1/2 items-center justify-between rounded-2xl border px-4 shadow-sm">
        <Logo />
        <div className="flex items-center">
          <Tooltip title="Star AITRADING on GitHub">
            <Button variant="ghost" size="icon" asChild>
              <Link
                href="https://github.com/bytedance/deer-flow"
                target="_blank"
              >
                <GithubOutlined />
              </Link>
            </Button>
          </Tooltip>
          <ThemeToggle />
          <Suspense>
            <SettingsDialog />
          </Suspense>
        </div>
      </header>
      <Main />
    </div>
  );
}
