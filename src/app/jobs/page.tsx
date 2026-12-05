"use client";

import React from "react";
import { RoleDiscoveryCard } from "@/components/jobs/RoleDiscoveryCard";
import { ApplicationAgentCard } from "@/components/jobs/ApplicationAgentCard";
import { TelemetryAgentCard } from "@/components/jobs/TelemetryAgentCard";
import { SkillProofAgentCard } from "@/components/jobs/SkillProofAgentCard";

export default function JobsPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT COLUMN (lg:col-span-4): Role Discovery Agent (3 tiles + Show all) */}
      <div className="lg:col-span-4">
        <RoleDiscoveryCard />
      </div>

      {/* RIGHT COLUMN (lg:col-span-8): Horizontal Pair (Application + Telemetry) + Wide Skill-Proof */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <ApplicationAgentCard />
          <TelemetryAgentCard />
        </div>
        <SkillProofAgentCard />
      </div>
    </div>
  );
}
