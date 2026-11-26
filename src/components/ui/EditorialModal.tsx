"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface EditorialModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  maxWidth?: string;
  children: React.ReactNode;
}

export function EditorialModal({
  open,
  onClose,
  title,
  eyebrow,
  maxWidth = "max-w-xl",
  children,
}: EditorialModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editorial-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-navy-deep/70 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${maxWidth} max-h-[88vh] overflow-y-auto bg-white border border-border shadow-2xl rounded-sm`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5 sm:px-8">
              <div>
                {eyebrow && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary mb-1.5">
                    {eyebrow}
                  </p>
                )}
                <h3
                  id="editorial-modal-title"
                  className="font-editorial text-2xl font-semibold text-navy tracking-tight"
                >
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="cursor-pointer p-2 -mr-2 text-muted hover:text-navy hover:bg-surface-subtle transition-colors rounded-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 py-6 sm:px-8 sm:py-7">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
