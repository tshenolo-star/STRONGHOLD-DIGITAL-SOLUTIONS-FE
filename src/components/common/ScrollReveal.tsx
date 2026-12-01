"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      document.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const seen = new WeakSet<Element>();

    const reveal = (el: HTMLElement) => {
      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter((child) => child.hasAttribute("data-anim"))
        : [];
      const index = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = `${(index % 3) * 140}ms`;
      el.addEventListener(
        "transitionend",
        () => {
          el.style.transitionDelay = "";
        },
        { once: true },
      );
      el.classList.add("is-visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-anim]:not(.is-visible)").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        observer.observe(el);
      });
    };

    scan();

    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
