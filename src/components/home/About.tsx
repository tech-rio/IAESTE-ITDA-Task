import Image from "next/image";

const HIGHLIGHTS = [
  {
    label: "Technical & Scientific",
    detail: "Paid internships tailored to engineering, science, and professional disciplines.",
  },
  {
    label: "Two-Way Exchange",
    detail: "Sending JECRC students abroad while welcoming international interns to Jaipur.",
  },
  {
    label: "Student-Run Support",
    detail: "Dedicated teams guiding documentation, visas, housing, and cultural integration.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="bg-surface-subtle border-y border-border py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic Editorial Photograph */}
          <div className="lg:col-span-5">
            <figure className="bg-white border border-border p-2.5 sm:p-3 rounded-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/images/editorial/who-we-are.avif"
                  alt="IAESTE LC JECRC team and exchange activities at JECRC University"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between gap-4 text-xs text-muted">
                <span>IAESTE LC JECRC Committee &amp; Interns</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/75">
                  Jaipur
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                01 / About Us
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy">
                Opportunities that take you further.
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-[1.0625rem] leading-[1.75] text-ink/85">
              <p>
                The International Association for the Exchange of Students for Technical Experience (
                <strong className="font-semibold text-navy">IAESTE</strong>) is a global,
                independent, non-profit organisation providing high-quality, paid internships for
                students in technical, scientific, and professional fields.
              </p>
              <p>
                <strong className="font-semibold text-navy">IAESTE LC JECRC</strong> is the local
                committee at <strong className="font-semibold text-navy">JECRC University</strong>
                , Jaipur, dedicated to connecting students with international technical internships
                while hosting workshops and cultural exchange programmes right on campus.
              </p>
              <p>
                From application documentation and visa guidance to accommodation coordination and
                cultural excursions, our student-run departments manage every stage so interns can
                focus on technical learning, cross-cultural collaboration, and lifelong networks.
              </p>
            </div>

            {/* Ruled Editorial Highlights (No generic boxed cards) */}
            <div className="pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {HIGHLIGHTS.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <p className="text-sm font-semibold text-navy">{item.label}</p>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
