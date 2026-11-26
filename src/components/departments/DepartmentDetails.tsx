import { ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import type { Department } from "@/lib/data/departments";

interface DepartmentDetailsProps {
  department: Department;
  panelId: string;
  onClose: () => void;
}

export function DepartmentDetails({
  department,
  panelId,
  onClose,
}: DepartmentDetailsProps) {
  return (
    <motion.div
      id={panelId}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-border bg-surface-subtle/75 px-6 py-8 sm:px-9 sm:py-10 space-y-8"
    >
      {/* Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Department {department.number} · Overview
          </p>
          <h4 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-navy">
            Role &amp; Mandate
          </h4>
        </div>
        <div className="lg:col-span-8">
          <p className="text-base sm:text-[1.125rem] leading-[1.78] text-ink/90">
            {department.expandedIntro}
          </p>
        </div>
      </div>

      {/* Responsibilities */}
      <div className="pt-6 border-t border-border space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Key Responsibilities
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {department.responsibilities.map((group) => (
            <div
              key={group.title}
              className="bg-white border border-border rounded-sm p-5 sm:p-6 space-y-3"
            >
              <h5 className="text-base font-semibold text-navy tracking-tight">
                {group.title}
              </h5>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] text-muted leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-xs bg-primary shrink-0 mt-2"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution + Close */}
      <div className="pt-6 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="border-l-2 border-primary pl-4 sm:pl-5 max-w-3xl space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Department Contribution
          </p>
          <p className="font-editorial text-xl sm:text-[1.45rem] italic text-navy leading-[1.6]">
            &ldquo;{department.contribution}&rdquo;
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer self-start md:self-center shrink-0 inline-flex items-center gap-2 border border-navy/25 hover:border-navy bg-white text-navy text-[15px] font-medium px-5 py-2.5 rounded-sm transition-colors"
        >
          <span>Show Less</span>
          <ChevronUp className="w-4 h-4 text-primary" />
        </button>
      </div>
    </motion.div>
  );
}
