"use client";

import { useEffect } from "react";
import { enableProfileMotion } from "./profileMotion";

export default function ReadingMotion() {
  useEffect(() => enableProfileMotion(document.querySelector(".homepage")), []);

  useEffect(() => {
    // The default state is always readable, even before hydration or on a deep link.
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        if (!el.matches(":target, :focus-within") && entry.boundingClientRect.top > 80) {
          el.classList.add("enter-reading");
        }
      }
    }, { rootMargin: "0px 0px -18px" });
    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
