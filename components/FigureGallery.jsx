"use client";

import { useRef, useState } from "react";

export default function FigureGallery({ figures, cols = 1, pixelated, zoomHint, closeLabel }) {
  const dialog = useRef(null);
  const [active, setActive] = useState(null);
  const imageStyle = pixelated ? { imageRendering: "pixelated" } : undefined;

  return (
    <>
      <div className={`figures ${cols === 2 ? "paired" : ""}`}>
        {figures.map((fig) => (
          <figure key={fig.src}>
            <button type="button" title={zoomHint} aria-haspopup="dialog"
              onClick={() => {
                setActive(fig);
                dialog.current.showModal();
              }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={fig.src} alt={fig.alt} width={fig.width} height={fig.height}
                loading="lazy" style={imageStyle} />
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20">
                <path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"
                  stroke="currentColor" fill="none" strokeWidth="1.6" />
              </svg>
            </button>
            {fig.caption && <figcaption>{fig.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <dialog className="lightbox" ref={dialog} aria-label={active?.alt || zoomHint}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        onClose={() => setActive(null)}>
        <div>
          <button type="button" aria-label={closeLabel} onClick={() => dialog.current.close()}>×</button>
          {active && <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={active.src} alt={active.alt} width={active.width} height={active.height} style={imageStyle} />
            {active.caption && <p>{active.caption}</p>}
          </>}
        </div>
      </dialog>
    </>
  );
}
