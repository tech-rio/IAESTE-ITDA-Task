"use client";

import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { EditorialModal } from "@/components/ui/EditorialModal";

interface MembershipModalProps {
  open: boolean;
  onClose: () => void;
}

export function MembershipModal({ open, onClose }: MembershipModalProps) {
  return (
    <EditorialModal
      open={open}
      onClose={onClose}
      eyebrow="Join IAESTE LC JECRC"
      title="Avail Student Membership"
    >
      <div className="space-y-5 text-sm sm:text-base text-muted leading-relaxed">
        <p className="text-ink">
          Membership connects JECRC University students with paid international technical
          internships, local committee workshops, and cultural exchange initiatives.
        </p>
        <ul className="space-y-2.5 border-y border-border py-4">
          <li className="flex items-start gap-2.5 text-sm text-ink">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>Access global technical, scientific, and professional internship offers</span>
          </li>
          <li className="flex items-start gap-2.5 text-sm text-ink">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>Receive application, documentation, and visa guidance from our committee</span>
          </li>
          <li className="flex items-start gap-2.5 text-sm text-ink">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>Collaborate with incoming international interns hosted at JECRC University</span>
          </li>
        </ul>
        <div className="space-y-2 text-sm">
          <p className="font-medium text-navy">Committee Contact</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-muted">
            <a
              href="mailto:head.hra@iaestelcjecrc.com"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4 text-primary" />
              head.hra@iaestelcjecrc.com
            </a>
            <a
              href="tel:+916376044011"
              className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              +91 6376044011
            </a>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href="https://member.iaestelcjecrc.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-navy text-white text-sm font-medium px-5 py-2.5 rounded-sm transition-colors"
          >
            Open Member Portal
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border border-border text-ink text-sm font-medium px-4 py-2.5 rounded-sm hover:border-navy transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </EditorialModal>
  );
}
