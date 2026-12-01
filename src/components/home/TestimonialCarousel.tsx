"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/data/home";

const GAP = "1.5rem";
const SLIDE_MS = 700;

/** How long the visible cards stay: about 3s plus 0.4s per word of the longest quote, between 7s and 14s. */
const dwellFor = (quotes: string[]) => {
  const words = Math.max(...quotes.map((quote) => quote.trim().split(/\s+/).length));
  return Math.min(14000, Math.max(7000, 3000 + words * 400));
};

function usePerView() {
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return perView;
}

function Arrow({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  const prev = direction === "prev";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={prev ? "Previous testimonials" : "Next testimonials"}
      className={`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-navy-800 shadow-sm transition-colors hover:border-teal-500 hover:text-teal-700 ${
        prev ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={prev ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

export default function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const perView = usePerView();
  const total = items.length;
  const carousel = total > perView;
  const slides = carousel ? [...items, ...items.slice(0, perView)] : items;

  const [position, setPosition] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const touchStart = useRef<number | null>(null);

  const paused = hovering || focused || !inView || !tabVisible || reducedMotion || !carousel;

  const lock = () => {
    busy.current = true;
    window.setTimeout(() => (busy.current = false), SLIDE_MS + 50);
  };

  const next = useCallback(() => {
    if (busy.current) return;
    lock();
    setAnimate(true);
    setPosition((value) => value + 1);
  }, []);

  const prev = useCallback(() => {
    if (busy.current) return;
    lock();
    if (position === 0) {
      setAnimate(false);
      setPosition(total);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setPosition(total - 1);
        }),
      );
    } else {
      setAnimate(true);
      setPosition(position - 1);
    }
  }, [position, total]);

  // Start again from the first card whenever the number of visible cards changes.
  useEffect(() => {
    setAnimate(false);
    setPosition(0);
  }, [perView]);

  // After sliding onto the copied cards at the end, jump back to the start without animation.
  useEffect(() => {
    if (!carousel || position !== total) return;
    const timer = window.setTimeout(() => {
      setAnimate(false);
      setPosition(0);
    }, SLIDE_MS + 20);
    return () => window.clearTimeout(timer);
  }, [position, total, carousel]);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const visible = slides.slice(position, position + perView).map((item) => item.quote);
    const timer = window.setTimeout(next, dwellFor(visible.length ? visible : [""]));
    return () => window.clearTimeout(timer);
  }, [paused, position, perView, slides, next]);

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStart.current === null || !carousel) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(distance) > 50) (distance < 0 ? next : prev)();
  };

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="relative"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <div className="overflow-hidden">
        <div className="flex gap-6">
          {slides.map((item, index) => (
            <figure
              key={`${item.name}-${index}`}
              aria-hidden={index >= total}
              className="flex shrink-0 basis-full flex-col rounded-xl border border-line bg-white p-6 md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
              style={{
                transform: `translateX(calc(${position} * (-100% - ${GAP})))`,
                transition: animate ? `transform ${SLIDE_MS}ms ease-in-out` : "none",
              }}
            >
              <blockquote className="flex-1 leading-relaxed text-navy-800">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-navy-700">{item.role}</p>
                </div>
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line bg-mist">
                  {item.logo && <Image src={item.logo} alt="" fill sizes="48px" className="object-contain p-1.5" />}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {carousel && (
        <>
          <Arrow direction="prev" onClick={prev} />
          <Arrow direction="next" onClick={next} />
        </>
      )}
    </div>
  );
}