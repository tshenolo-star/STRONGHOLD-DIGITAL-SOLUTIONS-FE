"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { companyProfile } from "@/data/companyProfile";

type Props = {
  open: boolean;
  onClose: () => void;
};

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function CompanyProfileModal({ open, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const frame = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      return () => cancelAnimationFrame(frame);
    }
    setVisible(false);
    const timer = window.setTimeout(() => setMounted(false), 250);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    const previousOverflow = root.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    root.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      root.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, [mounted]);

  useEffect(() => {
    if (open && visible) closeRef.current?.focus();
  }, [open, visible]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(focusableSelector));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      onKeyDown={onKeyDown}
    >
      <div
        className={`absolute inset-0 bg-navy-900/70 transition-opacity duration-300 motion-reduce:transition-none ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="company-profile-title"
        className={`relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white text-navy-900 shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none sm:max-h-[88dvh] sm:rounded-2xl ${
          visible ? "translate-y-0 opacity-100 sm:scale-100" : "translate-y-8 opacity-0 sm:scale-95"
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line bg-navy-900 px-5 py-5 text-white sm:px-7">
          <div>
            <h2 id="company-profile-title" className="text-xl font-bold sm:text-2xl">
              StrongHold Digital Solutions
            </h2>
            <p className="mt-1 text-sm text-white/75">{companyProfile.title}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close company profile"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 transition-colors hover:bg-white hover:text-navy-900"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
          <section>
            <h3 className="text-base font-bold">Who we are</h3>
            <p className="mt-2 leading-relaxed text-navy-700">{companyProfile.overview}</p>
          </section>

          <section className="mt-6">
            <h3 className="text-base font-bold">What we do</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-[15px] text-navy-800 sm:grid-cols-2">
              {companyProfile.services.map((service) => (
                <li key={service} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />
                  {service}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="text-base font-bold">Who we support</h3>
            <p className="mt-2 leading-relaxed text-navy-700">{companyProfile.clients.join(", ")}.</p>
          </section>

          <section className="mt-6">
            <h3 className="text-base font-bold">Contact</h3>
            <dl className="mt-3 grid gap-3 text-[15px] sm:grid-cols-2">
              {companyProfile.contact.map((item) => (
                <div key={item.label} className="rounded-lg bg-mist px-4 py-3">
                  <dt className="text-xs font-bold uppercase tracking-wide text-navy-700">{item.label}</dt>
                  <dd className="mt-0.5 break-words font-semibold">
                    {item.href ? (
                      <a href={item.href} className="hover:text-teal-700">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="flex flex-col gap-3 border-t border-line bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-sm text-navy-700">Full profile: {companyProfile.fileNote}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onClose} className="btn btn-outline">
              Close
            </button>
            <a href={companyProfile.file} download={companyProfile.downloadName} className="btn btn-primary">
              {companyProfile.downloadLabel}
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
