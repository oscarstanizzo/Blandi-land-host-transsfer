import React, { useEffect, useRef, useState } from "react";
import { ResponsiveImage } from "./ResponsiveImage";

/**
 * Drag-to-compare before/after slider.
 * Implementation notes:
 *  - The comparison is driven by an <input type="range"> layered on top
 *    at opacity 0. That gives us pointer, touch, keyboard and screen-
 *    reader support "for free" — we don't reimplement any of it.
 *  - Keyboard stride is 4 (arrow-key percent). Small enough to feel fine
 *    dragging, large enough to be usable from the keyboard.
 *  - The "after" image is clipped with clip-path: inset(0 0 0 var(--pos)).
 *  - Both photos are deferred until after the window "load" event so
 *    they do not compete with the LCP hero for bandwidth.
 */
export default function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);
  const [loadImgs, setLoadImgs] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setLoadImgs(true);
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoadImgs(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative w-full max-w-4xl mx-auto select-none"
      style={{ "--pos": `${pos}%` }}
      data-testid="before-after-slider"
    >
      <div
        className="relative aspect-[4/3] bg-[#F1F2ED] overflow-hidden border border-[#E2E4DD]"
      >
        {loadImgs ? (
          <>
            <ResponsiveImage
              name="backyard-transformation-before"
              alt="Overgrown backyard, weeds through the pavers, old dog house in the corner"
              sizes="(max-width: 900px) 100vw, 900px"
              className="absolute inset-0 w-full h-full object-cover"
              testid="ba-before"
            />
            <div
              className="absolute inset-0"
              style={{ clipPath: "inset(0 0 0 var(--pos))" }}
              aria-hidden="true"
            >
              <ResponsiveImage
                name="backyard-transformation-after"
                alt="The same backyard cleared: overgrowth pulled, pavers swept clean; orange traffic cones are the crew's own kit"
                sizes="(max-width: 900px) 100vw, 900px"
                className="absolute inset-0 w-full h-full object-cover"
                testid="ba-after"
              />
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#63685E] font-sub text-sm">
            Loading before &amp; after…
          </div>
        )}

        {/* Labels */}
        <div className="absolute top-3 left-3 bg-white/95 text-[#242823] font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
          Before
        </div>
        <div className="absolute top-3 right-3 bg-[#476932] text-white font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
          After
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-px bg-white shadow-[0_0_0_1px_rgba(31,46,22,0.35)] pointer-events-none"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        />

        {/* Handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white border-2 border-[#476932] pointer-events-none flex items-center justify-center"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#476932]" fill="currentColor">
            <path d="M8 6L2 12l6 6V6zm8 0v12l6-6-6-6z" />
          </svg>
        </div>

        {/* The actual accessible control */}
        <input
          type="range"
          min="0"
          max="100"
          step="4"
          value={pos}
          onChange={(e) => setPos(parseInt(e.target.value, 10))}
          aria-label="Reveal after photo — drag or use arrow keys"
          className="absolute inset-0 w-full h-full cursor-ew-resize opacity-0 focus-visible:opacity-100"
          data-testid="before-after-range"
          style={{ appearance: "none" }}
        />
      </div>
      <p className="mt-4 text-center font-sub text-sm text-[#63685E]">
        Drag the handle, or use ← → arrow keys, to compare before and after.
      </p>
    </div>
  );
}
