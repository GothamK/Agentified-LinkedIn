"use client";

import React from "react";
import { GraphExpansionCard } from "@/components/network/GraphExpansionCard";
import { ReferralPathfindingCard } from "@/components/network/ReferralPathfindingCard";

export default function NetworkPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      <GraphExpansionCard />
      <ReferralPathfindingCard />
    </div>
  );
}
