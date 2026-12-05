import type { Metadata } from "next";
import "./globals.css";
import { AppStateProvider } from "@/context/AppStateContext";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "LinkedIn Agentified — India Tech & SaaS Edition",
  description:
    "Agent-first LinkedIn platform with 13 deterministic career, network, peer-circle, telemetry, and executive intelligence agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="free" suppressHydrationWarning>
      <body>
        <AppStateProvider>
          <AppShell>{children}</AppShell>
        </AppStateProvider>
      </body>
    </html>
  );
}
