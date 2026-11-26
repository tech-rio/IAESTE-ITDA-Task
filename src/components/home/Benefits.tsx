import Image from "next/image";
import { Globe, Briefcase, Users, Compass } from "lucide-react";

const BENEFITS = [
  {
    index: "01",
    title: "International Exposure",
    description:
      "Immerse yourself in a new country and work culture while contributing to technical, scientific, or engineering teams across borders.",
    icon: Globe,
  },
  {
    index: "02",
    title: "Career Development",
    description:
      "Gain real-world industry and research laboratory experience on substantive projects that strengthen your technical portfolio.",
    icon: Briefcase,
  },
  {
    index: "03",
    title: "Global Networking",
    description:
      "Build lasting connections with international peers, host mentors, and a worldwide community of IAESTE alumni and local committees.",
    icon: Users,
  },
  {
    index: "04",
    title: "Personal Growth",
    description:
      "Develop independence, cross-cultural fluency, adaptability, and confidence by navigating professional life outside your home campus.",
    icon: Compass,
  },
];

export function Benefits() {
  return (
    <section id="why-iaeste" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                02 / Why IAESTE
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy">
                More than an internship.
              </h2>
              <p className="text-base sm:text-[1.0625rem] text-muted leading-relaxed">
                Every IAESTE placement pairs technical training with cultural exchange—preparing
                students to collaborate effectively in global workplaces.
              </p>
            </div>

            <figure className="border border-border bg-surface-subtle overflow-hidden rounded-sm">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/editorial/trip-1.avif"
                  alt="IAESTE LC JECRC cultural trip with international exchange interns"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-muted border-t border-border bg-white">
                Cultural exchange excursions hosted alongside technical placements in Jaipur.
              </figcaption>
            </figure>
          </div>

          {/* Right Editorial Ruled List (No identical 4-card grid) */}
          <div className="lg:col-span-7 border-t border-border divide-y divide-border">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.index}
                  className="group relative py-8 sm:py-10 pl-0 sm:pl-6 transition-colors duration-200 hover:bg-surface-subtle/60"
                >
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute left-0 top-8 bottom-8 w-[2px] bg-transparent group-hover:bg-primary transition-colors duration-200"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7">
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-xs font-semibold tracking-widest text-muted tabular-nums">
                        {benefit.index}
                      </span>
                      <div className="w-11 h-11 flex items-center justify-center border border-border bg-white text-primary group-hover:border-primary/40 transition-colors rounded-sm">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-editorial text-2xl font-semibold text-navy tracking-tight">
                        {benefit.title}
                      </h3>
                      <p className="text-base text-muted leading-relaxed max-w-xl">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
