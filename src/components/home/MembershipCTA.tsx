"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MembershipModal } from "@/components/ui/MembershipModal";

export function MembershipCTA() {
  const [membershipOpen, setMembershipOpen] = useState(false);

  return (
    <>
      <section id="membership" className="bg-navy text-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-secondary inline-block" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  Membership · IAESTE LC JECRC
                </p>
              </div>

              <h2 className="font-editorial text-3xl sm:text-5xl leading-[1.1] font-semibold tracking-[-0.015em] text-white">
                Your next opportunity starts here.
              </h2>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                Become part of a global student network and take your first step towards
                international experience.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setMembershipOpen(true)}
                  className="cursor-pointer inline-flex items-center gap-2.5 bg-white hover:bg-primary text-navy hover:text-white text-[15px] font-medium px-6 py-3.5 rounded-sm transition-colors duration-200"
                >
                  <span>Avail Membership</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="https://member.iaestelcjecrc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white text-[15px] font-medium px-5 py-3.5 rounded-sm transition-colors duration-200"
                >
                  <span>Member Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-secondary" />
                </a>
              </div>
            </div>

            {/* Right Framed Exchange Photo */}
            <div className="lg:col-span-5">
              <figure className="border border-white/15 bg-navy-deep p-2.5 rounded-sm">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/editorial/membership-1.avif"
                    alt="IAESTE LC JECRC members and exchange cohort"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between text-xs text-white/70">
                  <span>Work. Experience. Discover.</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    JECRC University
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <MembershipModal open={membershipOpen} onClose={() => setMembershipOpen(false)} />
    </>
  );
}
