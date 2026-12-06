"use client";

import { useEffect, useState } from "react";

export default function FigureGallery({ figures, cols = 1, pixelated = false, zoomHint = "Click figure to enlarge" }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return undefined;
    function onKeyDown(e) {
      if (e.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  if (!figures?.length) return null;

  return (
    <>
      <div className={`mt-4 grid gap-3.5 ${cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
        {figures.map((fig) => (
          <figure key={fig.src}>
            <button
              type="button"
              onClick={() => setActive(fig)}
              title={zoomHint}
              className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface p-2 text-left transition-colors hover:border-accent/45"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fig.src}
                alt={fig.alt || ""}
                width={fig.width}
                height={fig.height}
                loading="lazy"
                className={`h-auto w-full rounded-[3px] ${pixelated ? "[image-rendering:pixelated]" : ""}`}
              />
            </button>
            {fig.caption ? (
              <figcaption className="mt-2 text-xs leading-relaxed text-muted">
                {fig.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/75 p-4 backdrop-blur-[2px] sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-5xl cursor-default overflow-auto rounded-lg border border-line bg-surface p-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute top-4 right-4 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-sm text-muted shadow-sm transition-colors hover:text-foreground"
            >
              ✕
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.src}
              alt={active.alt || ""}
              width={active.width}
              height={active.height}
              className={`max-h-[82vh] w-[min(88vw,56rem)] rounded bg-white object-contain p-1 ${
                pixelated ? "[image-rendering:pixelated]" : ""
              }`}
            />
            {active.caption ? (
              <p className="mt-2.5 max-w-3xl text-xs leading-relaxed text-muted">{active.caption}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
