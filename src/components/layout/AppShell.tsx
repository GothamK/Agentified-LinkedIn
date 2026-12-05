"use client";

import React from "react";
import { TopNavBar } from "@/components/layout/TopNavBar";
import { BottomAgentChatBar } from "@/components/agents/BottomAgentChatBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <TopNavBar />

      {/* Main Content Container — max-w-[1360px], generous breathing room & pb-36 bottom clearance */}
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 sm:px-6 lg:px-8 pt-6 pb-36">
        {children}
      </main>

      {/* Persistent Bottom-Anchored Gemini-Style Agent Chat Bar */}
      <BottomAgentChatBar />
    </div>
  );
}
