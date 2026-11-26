"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Camera } from "lucide-react";
import { EditorialModal } from "@/components/ui/EditorialModal";
import { MembershipModal } from "@/components/ui/MembershipModal";

const GALLERY_PREVIEW = [
  {
    src: "/images/editorial/home2.avif",
    caption: "International student exchange cohort at JECRC University",
  },
  {
    src: "/images/editorial/who-we-are.avif",
    caption: "IAESTE LC JECRC student committee collaboration",
  },
  {
    src: "/images/editorial/trip-1.avif",
    caption: "Cultural excursion for incoming international interns",
  },
  {
    src: "/images/editorial/orientation-1.avif",
    caption: "Campus orientation and exchange onboarding",
  },
  {
    src: "/images/editorial/home4.avif",
    caption: "Global fellowship and cross-cultural exchange",
  },
  {
    src: "/images/editorial/membership-1.avif",
    caption: "Student leadership and international exchange network",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const isDepartments = pathname === "/department";
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<null | "gallery" | "membership">(
    null
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const baseLinkClass =
    "relative text-[14px] font-medium transition-colors duration-200 py-1 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-primary after:transition-all after:duration-200";

  const getNavLinkClass = (active: boolean) =>
    `${baseLinkClass} ${
      active
        ? "text-primary font-semibold after:w-full"
        : "text-ink/85 hover:text-primary after:w-0 hover:after:w-full"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-border transition-shadow duration-200 ${
          scrolled ? "shadow-[0_4px_20px_rgba(8,43,73,0.06)]" : ""
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex h-20 sm:h-24 items-center justify-between gap-6">
            {/* Left: Official Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 focus-visible:outline-primary"
              aria-label="IAESTE LC JECRC Home"
            >
              <Image
                src="/logo/iaeste-logo-standard.png"
                alt="IAESTE LC JECRC official logo"
                width={280}
                height={140}
                priority
                className="h-14 sm:h-18 lg:h-20 w-auto object-contain"
              />
            </Link>

            {/* Center: Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-9"
            >
              <Link
                href="/"
                aria-current={isHome ? "page" : undefined}
                className={getNavLinkClass(isHome)}
              >
                Home
              </Link>
              <Link
                href="/department"
                aria-current={isDepartments ? "page" : undefined}
                className={getNavLinkClass(isDepartments)}
              >
                Departments
              </Link>
              <Link href="/#about" className={getNavLinkClass(false)}>
                About
              </Link>
              <button
                type="button"
                onClick={() => setActiveModal("gallery")}
                className={getNavLinkClass(false)}
              >
                Gallery
              </button>
            </nav>

            {/* Right: Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="https://member.iaestelcjecrc.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-navy hover:text-primary px-3.5 py-2 transition-colors duration-200"
              >
                Login
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
              <button
                type="button"
                onClick={() => setActiveModal("membership")}
                className="cursor-pointer inline-flex items-center gap-2 bg-primary hover:bg-navy text-white text-[14px] font-medium px-5 py-2.5 rounded-sm transition-colors duration-200"
              >
                Avail Membership
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden cursor-pointer p-2 text-navy hover:bg-surface-subtle rounded-sm transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-white px-6 py-6">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-current={isHome ? "page" : undefined}
                className={`text-base font-medium py-1 ${
                  isHome ? "text-primary font-semibold" : "text-ink hover:text-primary"
                }`}
              >
                Home
              </Link>
              <Link
                href="/department"
                onClick={() => setMobileOpen(false)}
                aria-current={isDepartments ? "page" : undefined}
                className={`text-base font-medium py-1 ${
                  isDepartments
                    ? "text-primary font-semibold"
                    : "text-ink hover:text-primary"
                }`}
              >
                Departments
              </Link>
              <Link
                href="/#about"
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-ink hover:text-primary py-1"
              >
                About
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setActiveModal("gallery");
                }}
                className="text-left text-base font-medium text-ink hover:text-primary py-1 cursor-pointer"
              >
                Gallery
              </button>
              <div className="pt-4 mt-2 border-t border-border flex flex-col gap-3">
                <a
                  href="https://member.iaestelcjecrc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-border text-navy text-sm font-medium px-4 py-2.5 rounded-sm hover:border-navy transition-colors"
                >
                  Login to Member Portal
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setActiveModal("membership");
                  }}
                  className="cursor-pointer bg-primary hover:bg-navy text-white text-sm font-medium px-4 py-2.5 rounded-sm transition-colors"
                >
                  Avail Membership
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Gallery Contact Sheet Modal */}
      <EditorialModal
        open={activeModal === "gallery"}
        onClose={() => setActiveModal(null)}
        eyebrow="Exchange Photography"
        title="Life at IAESTE LC JECRC"
        maxWidth="max-w-4xl"
      >
        <div className="space-y-5">
          <p className="text-sm text-muted flex items-center gap-2">
            <Camera className="w-4 h-4 text-primary shrink-0" />
            Authentic moments from incoming cohorts, cultural excursions, and campus orientations at
            JECRC University.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY_PREVIEW.map((item) => (
              <figure
                key={item.src}
                className="border border-border bg-surface-subtle overflow-hidden rounded-sm"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2.5 text-xs text-muted leading-snug">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </EditorialModal>

      {/* Shared Avail Membership Modal */}
      <MembershipModal
        open={activeModal === "membership"}
        onClose={() => setActiveModal(null)}
      />
    </>
  );
}
