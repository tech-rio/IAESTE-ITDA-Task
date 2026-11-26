import Image from "next/image";
import Link from "next/link";
import { DEPARTMENTS } from "@/lib/data/departments";

export function DepartmentHero() {
  return (
    <section
      id="top"
      className="bg-white border-b border-border pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-18 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 space-y-10 lg:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Editorial Heading Focus */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-primary inline-block" aria-hidden="true" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                The People Behind The Opportunities
              </p>
            </div>

            <h1 className="font-editorial text-[2.65rem] leading-[1.06] sm:text-[3.5rem] lg:text-[4.15rem] font-semibold tracking-[-0.02em] text-navy">
              Meet the departments powering{" "}
              <span className="italic text-primary font-medium">IAESTE LC JECRC.</span>
            </h1>

            <p className="max-w-2xl text-base sm:text-lg lg:text-[1.1875rem] leading-relaxed text-muted">
              Seven departments. One shared purpose. Discover the people and teams working behind
              international opportunities, student experiences and global connections.
            </p>
          </div>

          {/* Right: Asymmetric Photography */}
          <div className="lg:col-span-5">
            <figure className="bg-surface-subtle border border-border p-2.5 rounded-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/editorial/home1.avif"
                  alt="IAESTE LC JECRC student committee members collaborating on campus"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between gap-4 text-xs text-muted">
                <span>Seven Student-Run Departments</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/75">
                  JECRC University
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Quick Department Directory Index */}
        <nav
          aria-label="Department quick navigation"
          className="pt-6 border-t border-border flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Directory
          </span>
          {DEPARTMENTS.map((dept) => (
            <Link
              key={dept.id}
              href={`#${dept.id}`}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-ink/85 hover:text-primary transition-colors py-1"
            >
              <span className="text-[13px] font-semibold text-primary tabular-nums">
                {dept.number}
              </span>
              <span>{dept.shortName}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
