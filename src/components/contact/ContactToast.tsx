"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { CheckIcon } from "@/components/common/Icons";
import { contactContent } from "@/data/contact";

type Props = {
  onDone: () => void;
};

export default function ContactToast({ onDone }: Props) {
  const toastRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = toastRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(onDone, 4500);
      return () => window.clearTimeout(timer);
    }

    const timeline = gsap.timeline({ onComplete: onDone });
    gsap.set(element, { opacity: 0, y: -24, scale: 0.95 });
    timeline
      .to(element, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" })
      .to(element, { duration: 3.8 })
      .to(element, { opacity: 0, y: -16, scale: 0.95, duration: 0.4, ease: "power2.in" });

    return () => {
      timeline.kill();
    };
  }, [onDone]);

  function dismiss() {
    const element = toastRef.current;
    if (!element) {
      onDone();
      return;
    }
    gsap.to(element, { opacity: 0, y: -16, scale: 0.95, duration: 0.3, ease: "power2.in", onComplete: onDone });
  }

  return createPortal(
    <div
      ref={toastRef}
      role="status"
      aria-live="polite"
      className="fixed left-4 right-4 top-4 z-[9999] flex items-start gap-3 rounded-xl border border-white/15 bg-navy-900 px-5 py-4 shadow-2xl shadow-black/30 sm:left-auto sm:right-6 sm:top-6 sm:w-[340px]"
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-500/20 text-teal-500">
        <CheckIcon className="h-4 w-4" />
      </span>
      <div className="flex-1">
        <p className="text-sm font-semibold text-white">{contactContent.toast.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-white/70">{contactContent.toast.text}</p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="shrink-0 text-lg leading-none text-white/50 transition-colors hover:text-white"
      >
        &times;
      </button>
    </div>,
    document.body,
  );
}
