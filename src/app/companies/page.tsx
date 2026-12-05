"use client";

import React from "react";
import { Briefcase } from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { CompanyLogoBadge } from "@/components/visuals/MockVisuals";
import { EmployerIntelCard } from "@/components/companies/EmployerIntelCard";
import { CommercialBookingCard } from "@/components/companies/CommercialBookingCard";

export default function CompaniesPage() {
  const { companyIntel, selectedCompanyId, setSelectedCompanyId } =
    useAppState();

  return (
    <div className="space-y-6">
      {/* Sleek Horizontal 4-Company Logo Selector Strip */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        data-testid="company-selector-bar"
      >
        {companyIntel.map((comp) => {
          const selected = comp.id === selectedCompanyId;
          return (
            <button
              key={comp.id}
              type="button"
              data-testid={`company-pick-${comp.id}`}
              onClick={() => setSelectedCompanyId(comp.id)}
              className="li-card p-5 rounded-2xl flex items-center justify-between gap-3 text-left transition-all cursor-pointer"
              style={{
                borderColor: selected
                  ? "var(--accent-primary)"
                  : "var(--border-subtle)",
                backgroundColor: selected
                  ? "var(--bg-surface-subtle)"
                  : "var(--bg-surface)",
                boxShadow: selected
                  ? "0 0 0 1px var(--accent-primary)"
                  : undefined,
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <CompanyLogoBadge company={comp.name} size="md" />
                <div className="min-w-0">
                  <div
                    className="text-base font-bold truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {comp.name}
                  </div>
                  <div
                    className="text-xs truncate"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {comp.followersCount}
                  </div>
                </div>
              </div>
              <span className="li-badge inline-flex items-center gap-1 px-2.5 py-1 text-xs shrink-0">
                <Briefcase className="h-3 w-3" />
                {comp.openPmRoles}
              </span>
            </button>
          );
        })}
      </div>

      {/* Horizontal 2-Agent Split Above the Fold */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <EmployerIntelCard />
        <CommercialBookingCard />
      </div>
    </div>
  );
}
