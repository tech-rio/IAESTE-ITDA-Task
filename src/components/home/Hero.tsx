"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { EXCHANGE_TOTALS } from "@/lib/data/statistics";
import { MembershipModal } from "@/components/ui/MembershipModal";

export function Hero() {
  const [membershipOpen, setMembershipOpen] = useState(false);

  return (
    <>
      <section
        id="top"
        className="relative bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 overflow-hidden"
      >
        {/* Subtle lower light architectural band framing the photography diptych */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-surface-subtle border-t border-border"
        />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          {/* Editorial Top Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-primary inline-block" aria-hidden="true" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-navy/80">
                  IAESTE Local Committee · JECRC University, Jaipur
                </p>
              </div>

              <h1 className="font-editorial text-[2.75rem] leading-[1.06] sm:text-6xl lg:text-[4.35rem] font-semibold tracking-[-0.02em] text-navy">
                International Internships.
                <br />
                <span className="italic text-primary font-medium">
                  A World Beyond Boundaries.
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-muted">
                Connecting students with international opportunities, professional experiences and
                cultures across the globe.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setMembershipOpen(true)}
                  className="cursor-pointer inline-flex items-center gap-2.5 bg-primary hover:bg-navy text-white text-[15px] font-medium px-6 py-3.5 rounded-sm transition-colors duration-200"
                >
                  <span>Avail Membership</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="#about"
                  className="inline-flex items-center gap-2 border border-navy/25 hover:border-navy text-navy text-[15px] font-medium px-6 py-3.5 rounded-sm transition-colors duration-200"
                >
                  <span>Discover IAESTE</span>
                  <ArrowDownRight className="w-4 h-4 text-primary" />
                </Link>
              </div>
            </motion.div>

            {/* Right Institutional Ledger */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 lg:pb-1"
            >
              <div className="border-t border-border pt-5 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight text-navy tabular-nums">
                    {EXCHANGE_TOTALS.total}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted">Total Internships</p>
                </div>
                <div className="border-l border-border pl-4">
                  <p className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight text-primary tabular-nums">
                    {EXCHANGE_TOTALS.outgoing}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted">Outgoing</p>
                </div>
                <div className="border-l border-border pl-4">
                  <p className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight text-navy tabular-nums">
                    {EXCHANGE_TOTALS.incoming}
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted">Incoming</p>
                </div>
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Recorded Exchange Legacy · 2013–2025
              </p>
            </motion.div>
          </div>

          {/* Editorial Photography Diptych */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch"
          >
            <figure className="lg:col-span-8 relative overflow-hidden bg-navy border border-border rounded-sm">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full">
                <Image
                  src="/images/editorial/home2.avif"
                  alt="International and JECRC University students participating in an IAESTE LC JECRC exchange gathering"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-deep/80 via-navy-deep/30 to-transparent"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 px-5 py-4 sm:px-7 sm:py-5 flex flex-wrap items-center justify-between gap-2 text-white">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/95">
                  Work. Experience. Discover.
                </span>
                <span className="text-xs text-white/80">
                  IAESTE LC JECRC · International Exchange Community
                </span>
              </figcaption>
            </figure>

            <figure className="lg:col-span-4 flex flex-col justify-between bg-white border border-border rounded-sm overflow-hidden">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 w-full min-h-[220px]">
                <Image
                  src="/images/editorial/home4.avif"
                  alt="Students collaborating during an IAESTE LC JECRC international exchange program"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-5 sm:p-6 border-t border-border bg-white space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                  JECRC University · Jaipur
                </p>
                <p className="text-sm text-ink leading-relaxed">
                  Bridging technical students in Rajasthan with global laboratories, universities,
                  and industry employers.
                </p>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </section>

      <MembershipModal open={membershipOpen} onClose={() => setMembershipOpen(false)} />
    </>
  );
}
