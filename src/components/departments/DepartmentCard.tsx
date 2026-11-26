"use client";

import Image from "next/image";
import { ArrowDownRight, ChevronUp } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import type { Department } from "@/lib/data/departments";
import { DepartmentDetails } from "@/components/departments/DepartmentDetails";

export type DepartmentVariant =
  | "lead-wide"
  | "split-wide"
  | "split-narrow"
  | "inverted-wide"
  | "navy-anchor";

interface DepartmentCardProps {
  department: Department;
  variant: DepartmentVariant;
  isExpanded: boolean;
  onToggle: () => void;
}

export function DepartmentCard({
  department,
  variant,
  isExpanded,
  onToggle,
}: DepartmentCardProps) {
  const panelId = `department-details-${department.id}`;
  const isFullRow =
    isExpanded ||
    variant === "lead-wide" ||
    variant === "inverted-wide" ||
    variant === "navy-anchor";

  const spanClass = isFullRow
    ? "lg:col-span-12"
    : variant === "split-wide"
      ? "lg:col-span-7"
      : "lg:col-span-5";

  const isNavy = variant === "navy-anchor";
  const isInverted = variant === "inverted-wide";

  const surfaceClass = isNavy
    ? "bg-navy text-white border-navy"
    : isInverted
      ? "bg-surface-subtle text-ink border-border"
      : "bg-white text-ink border-border";

  return (
    <article
      id={department.id}
      className={`${spanClass} scroll-mt-28 border ${surfaceClass} rounded-sm overflow-hidden transition-colors`}
    >
      {isFullRow ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Image Column */}
          <figure
            className={`lg:col-span-6 relative min-h-[260px] sm:min-h-[320px] ${
              isInverted ? "lg:order-2 lg:border-l" : "lg:border-r"
            } ${isNavy ? "border-white/15 bg-navy-deep" : "border-border bg-surface-subtle"}`}
          >
            <div className="relative h-full w-full aspect-[16/10] lg:aspect-auto">
              <Image
                src={department.image}
                alt={department.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </figure>

          {/* Editorial Content Column */}
          <div
            className={`lg:col-span-6 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-8 ${
              isInverted ? "lg:order-1" : ""
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] tabular-nums ${
                    isNavy ? "text-secondary" : "text-primary"
                  }`}
                >
                  {department.number} · {department.focusTag}
                </span>
                <span
                  className={`text-[13px] font-medium tabular-nums ${
                    isNavy ? "text-white/65" : "text-muted"
                  }`}
                >
                  {department.responsibilities.length} Focus Areas
                </span>
              </div>

              <h3
                className={`font-editorial text-2xl sm:text-[2rem] lg:text-[2.35rem] leading-[1.14] font-semibold tracking-[-0.015em] ${
                  isNavy ? "text-white" : "text-navy"
                }`}
              >
                {department.name}
              </h3>

              <p
                className={`text-base sm:text-[1.125rem] leading-[1.7] ${
                  isNavy ? "text-white/85" : "text-muted"
                }`}
              >
                {department.shortDescription}
              </p>

              <p
                className={`text-[13px] pt-2.5 border-t ${
                  isNavy ? "border-white/15 text-white/70" : "border-border text-muted"
                }`}
              >
                {department.imageCaption}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                className={`cursor-pointer inline-flex items-center gap-2 text-[15px] font-medium px-5 py-3 rounded-sm transition-colors duration-200 ${
                  isNavy
                    ? isExpanded
                      ? "bg-white/15 text-white border border-white/30 hover:bg-white/25"
                      : "bg-white text-navy hover:bg-primary hover:text-white"
                    : isExpanded
                      ? "bg-navy text-white hover:bg-primary"
                      : "bg-primary text-white hover:bg-navy"
                }`}
              >
                <span>{isExpanded ? "Show Less" : "More Information"}</span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Paired Editorial Spread (split-wide or split-narrow) */
        <div className="flex flex-col h-full justify-between">
          <div>
            <figure className="relative border-b border-border bg-surface-subtle overflow-hidden">
              <div
                className={`relative w-full ${
                  variant === "split-wide"
                    ? "aspect-[16/10]"
                    : "aspect-[16/10] lg:aspect-[4/3]"
                }`}
              >
                <Image
                  src={department.image}
                  alt={department.imageAlt}
                  fill
                  sizes={
                    variant === "split-wide"
                      ? "(max-width: 1024px) 100vw, 58vw"
                      : "(max-width: 1024px) 100vw, 42vw"
                  }
                  className="object-cover"
                />
              </div>
            </figure>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-primary tabular-nums">
                  {department.number} · {department.focusTag}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-[1.85rem] lg:text-[2rem] leading-[1.15] font-semibold tracking-[-0.015em] text-navy">
                {department.name}
              </h3>

              <p className="text-base sm:text-[1.0625rem] text-muted leading-[1.7]">
                {department.shortDescription}
              </p>
            </div>
          </div>

          <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-4 border-t border-border flex items-center justify-between gap-4">
            <span className="text-[13px] font-medium text-muted tabular-nums">
              {department.responsibilities.length} Responsibility Areas
            </span>
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              aria-controls={panelId}
              className="cursor-pointer inline-flex items-center gap-2 bg-primary hover:bg-navy text-white text-[15px] font-medium px-5 py-2.5 rounded-sm transition-colors duration-200"
            >
              <span>More Information</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Expanded Inline Editorial Dossier */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <DepartmentDetails
            department={department}
            panelId={panelId}
            onClose={onToggle}
          />
        )}
      </AnimatePresence>
    </article>
  );
}
