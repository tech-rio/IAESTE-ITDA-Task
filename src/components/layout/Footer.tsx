"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { EditorialModal } from "@/components/ui/EditorialModal";

function InstagramIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const FAQ_ITEMS = [
  {
    q: "What is IAESTE?",
    a: "IAESTE (International Association for the Exchange of Students for Technical Experience) is a global, independent, non-profit organisation providing high-quality, paid internships for students in technical, scientific, and professional fields.",
  },
  {
    q: "Who can apply for IAESTE internships?",
    a: "Students enrolled in technical, scientific, or professional degree programs at JECRC University can become members of IAESTE LC JECRC and apply for international internship offers matching their academic profile.",
  },
  {
    q: "What support does IAESTE LC JECRC provide?",
    a: "Our student-run departments assist with documentation, visa preparation, accommodation guidance, and cultural exchange activities for both outgoing JECRC students and incoming international interns.",
  },
];

export function Footer() {
  const [faqOpen, setFaqOpen] = useState(false);

  return (
    <>
      <footer className="bg-navy text-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-block">
                <Image
                  src="/logo/iaeste-logo-white.png"
                  alt="IAESTE LC JECRC white logo"
                  width={320}
                  height={160}
                  className="h-20 sm:h-24 w-auto object-contain"
                />
              </Link>
              <div className="space-y-2">
                <p className="text-sm font-semibold tracking-wide text-white">
                  IAESTE LC JECRC
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                  Work. Experience. Discover.
                </p>
              </div>
              <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                Empowering students through international exchange programs and professional
                development opportunities.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/" className="text-white/80 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="text-white/80 hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#why-iaeste"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Benefits
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#membership"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Membership
                  </Link>
                </li>
              </ul>
            </div>

            {/* Student */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Student
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setFaqOpen(true)}
                    className="cursor-pointer text-white/80 hover:text-white transition-colors"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <a
                    href="mailto:head.hra@iaestelcjecrc.com"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <Link href="/department" className="text-white/80 hover:text-white transition-colors">
                    Our Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#experiences"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Testimonials
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>JECRC University, Jaipur, Rajasthan, India</span>
                </li>
                <li>
                  <a
                    href="mailto:head.hra@iaestelcjecrc.com"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-secondary shrink-0" />
                    <span>head.hra@iaestelcjecrc.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+916376044011"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-secondary shrink-0" />
                    <span>+91 6376044011</span>
                  </a>
                </li>
              </ul>

              <div className="pt-3 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/iaestelcjecrc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IAESTE LC JECRC on Instagram"
                  className="p-2.5 border border-white/15 rounded-sm text-white/80 hover:text-white hover:border-secondary transition-colors"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://www.linkedin.com/company/iaestelcjecrc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IAESTE LC JECRC on LinkedIn"
                  className="p-2.5 border border-white/15 rounded-sm text-white/80 hover:text-white hover:border-secondary transition-colors"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href="https://www.facebook.com/IAESTEIndiaLCJECRC"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IAESTE LC JECRC on Facebook"
                  className="p-2.5 border border-white/15 rounded-sm text-white/80 hover:text-white hover:border-secondary transition-colors"
                >
                  <FacebookIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <p>© 2026 IAESTE LC JECRC. All rights reserved.</p>
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-white/55">
              JECRC University · Jaipur, India
            </p>
          </div>
        </div>
      </footer>

      <EditorialModal
        open={faqOpen}
        onClose={() => setFaqOpen(false)}
        eyebrow="Student Information"
        title="Frequently Asked Questions"
      >
        <div className="divide-y divide-border">
          {FAQ_ITEMS.map((item) => (
            <div key={item.q} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
              <h4 className="text-base font-semibold text-navy">{item.q}</h4>
              <p className="text-sm text-muted leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </EditorialModal>
    </>
  );
}
