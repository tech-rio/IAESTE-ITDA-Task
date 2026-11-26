"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { STUDENT_TESTIMONIALS } from "@/lib/data/testimonials";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STUDENT_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? STUDENT_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === STUDENT_TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="experiences" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 space-y-12 lg:space-y-14">
        {/* Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              04 / Student Experiences
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy">
              Experiences that go beyond borders.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-widest text-muted mr-2 tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(STUDENT_TESTIMONIALS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous student experience"
              className="cursor-pointer w-10 h-10 flex items-center justify-center border border-border hover:border-navy text-navy rounded-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next student experience"
              className="cursor-pointer w-10 h-10 flex items-center justify-center border border-border hover:border-navy text-navy rounded-sm transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Featured Editorial Spread + Supporting Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Featured Student Story */}
          <div className="lg:col-span-7 bg-surface-subtle border border-border rounded-sm p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between h-full gap-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden border border-border bg-white rounded-sm">
                    <Image
                      src={active.image}
                      alt={`${active.name}, ${active.location}`}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="space-y-2">
                    <span
                      className={`inline-block text-[11px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 border rounded-xs ${
                        active.type === "Incoming"
                          ? "border-incoming/30 text-incoming bg-white"
                          : "border-primary/30 text-primary bg-white"
                      }`}
                    >
                      {active.type} Intern
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-navy">
                      {active.name}
                    </h3>
                    <p className="text-sm text-muted">{active.location}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Quote className="w-7 h-7 text-primary/35" strokeWidth={1.5} />
                  <blockquote className="font-editorial text-xl sm:text-[1.45rem] leading-[1.6] text-navy">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted">
                  <span>IAESTE LC JECRC Exchange Story</span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-navy/75">
                    {active.location}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right: Supporting 6-Student Selector List */}
          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-border lg:pl-8 flex flex-col justify-between">
            <div className="divide-y divide-border border-y border-border">
              {STUDENT_TESTIMONIALS.map((student, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-current={isActive ? "true" : undefined}
                    className={`cursor-pointer w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-colors duration-200 ${
                      isActive
                        ? "bg-surface-subtle border-l-2 border-l-primary"
                        : "hover:bg-surface-subtle/50 border-l-2 border-l-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="relative w-11 h-11 shrink-0 overflow-hidden border border-border rounded-sm bg-surface-subtle">
                        <Image
                          src={student.image}
                          alt={student.name}
                          fill
                          sizes="44px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate ${
                            isActive ? "text-navy" : "text-ink"
                          }`}
                        >
                          {student.name}
                        </p>
                        <p className="text-xs text-muted truncate">{student.location}</p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.14em] shrink-0 ${
                        isActive ? "text-primary" : "text-muted"
                      }`}
                    >
                      {student.type}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
