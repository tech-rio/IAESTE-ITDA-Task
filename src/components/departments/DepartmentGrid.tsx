"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DEPARTMENTS } from "@/lib/data/departments";
import {
  DepartmentCard,
  type DepartmentVariant,
} from "@/components/departments/DepartmentCard";

const DEPARTMENT_LAYOUTS: Record<string, DepartmentVariant> = {
  hr: "lead-wide",
  "it-da": "split-wide",
  "incoming-exchange": "split-narrow",
  "outgoing-exchange": "inverted-wide",
  administration: "split-narrow",
  pr: "split-wide",
  cra: "navy-anchor",
};

export function DepartmentGrid() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleDepartment = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="bg-surface-subtle py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 space-y-12">
        {/* Section Framing Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Committee Structure · 01–07
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy">
              How our seven departments operate.
            </h2>
          </div>
          <p className="text-base text-muted max-w-md leading-relaxed">
            Select <strong className="font-semibold text-navy">More Information</strong> on any
            department to inspect its mandate, key responsibilities, and contribution.
          </p>
        </div>

        {/* Varied Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {DEPARTMENTS.map((dept) => (
            <DepartmentCard
              key={dept.id}
              department={dept}
              variant={DEPARTMENT_LAYOUTS[dept.id] ?? "split-wide"}
              isExpanded={Boolean(expandedIds[dept.id])}
              onToggle={() => toggleDepartment(dept.id)}
            />
          ))}
        </div>

        {/* Bottom Editorial Bridge */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-navy">
              Interested in contributing to IAESTE LC JECRC?
            </p>
            <p className="text-base text-muted">
              Explore membership opportunities or return to the homepage overview.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#membership"
              className="inline-flex items-center gap-2 bg-primary hover:bg-navy text-white text-[15px] font-medium px-5 py-3 rounded-sm transition-colors"
            >
              <span>Avail Membership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-border bg-white hover:border-navy text-navy text-[15px] font-medium px-5 py-3 rounded-sm transition-colors"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
