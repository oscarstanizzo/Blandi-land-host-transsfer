import React, { useState, useEffect, useRef, useCallback } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Real photos only. Seven items across three groups.
// The two "backyard-transformation-*" files are reserved for the Home
// before/after slider and intentionally NOT duplicated here.
// Four more photos are coming from the owner (river-rock shed bed, front
// hostas bed, hemlock foundation bed, crew with loaded bin) — the layout
// tolerates additions without a rewrite.
const GROUPS = [
  {
    heading: "Mulch & beds",
    items: [
      { name: "mulch-backyard-japanese-maple", alt: "Backyard bed finished in fresh black mulch around a Japanese maple, edged with river rock against a flagstone patio." },
      { name: "mulch-ring-fabric-during",     alt: "Work in progress: landscape fabric cut and pinned in a circle around a mature front-yard tree, ready for the mulch to go on." },
      { name: "mulch-ring-mature-pine-after", alt: "Finished mulch ring around a mature pine, edged in a clean circle against the surrounding lawn." },
    ],
  },
  {
    heading: "Rock & stone",
    items: [
      { name: "river-rock-backyard-patio",       alt: "Backyard finished in river rock around stone slabs, with hydrangeas planted along a freshly stained cedar fence." },
      { name: "hero-front-yard-armour-stone",    alt: "Armour stone retaining wall built into a sloped front yard, with mulched beds planted above it." },
    ],
  },
  {
    heading: "Planting & design",
    items: [
      { name: "new-planting-timber-edge", alt: "New planting bed between an interlock walkway and a timber edge, freshly mulched with young shrubs spaced for growth." },
    ],
  },
  {
    heading: "Fence & hedge",
    items: [
      { name: "cedar-hedge-stained-fence", alt: "Row of emerald cedars planted as a privacy hedge along a new cedar fence, beside a grey composite deck." },
    ],
  },
];

// Flatten with a stable index so the lightbox can navigate across groups.
const FLAT = GROUPS.flatMap((g) => g.items);

export default function GalleryPage() {
  const [active, setActive] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRefs = useRef({}); // index -> button element that opened it

  const openAt = (idx, el) => {
    triggerRefs.current[idx] = el;
    setActive(idx);
  };

  const close = useCallback(() => {
    const idx = active;
    setActive(null);
    // Return focus to the opener thumbnail
    setTimeout(() => {
      const el = triggerRefs.current[idx];
      if (el && typeof el.focus === "function") el.focus();
    }, 0);
  }, [active]);

  const step = useCallback(
    (delta) => {
      if (active === null) return;
      const next = (active + delta + FLAT.length) % FLAT.length;
      setActive(next);
    },
    [active]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    };
    document.addEventListener("keydown", onKey);
    // Move focus into the dialog for screen readers
    setTimeout(() => closeBtnRef.current && closeBtnRef.current.focus(), 0);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  return (
    <div data-testid="gallery-page">
      <PageHero
        eyebrow="Gallery"
        title="Real jobs. Real crew. Real photos."
        subtitle="Recent work across Etobicoke. Nothing on this page is stock imagery."
        image="/photos/river-rock-backyard-patio-1400.jpg"
        testid="gallery-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="gallery-grid-section">
        <div className="tlb-container space-y-16">
          {GROUPS.map((group, gi) => (
            <div key={group.heading} data-testid={`gallery-group-${gi}`}>
              <SectionHeader eyebrow={`Group ${gi + 1}`} title={group.heading} />
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                {group.items.map((img) => {
                  const flatIdx = FLAT.findIndex((f) => f.name === img.name);
                  return (
                    <button
                      key={img.name}
                      type="button"
                      onClick={(e) => openAt(flatIdx, e.currentTarget)}
                      className="group relative block overflow-hidden bg-[#F1F2ED] border border-[#E2E4DD]"
                      data-testid={`gallery-item-${flatIdx}`}
                      aria-label={`Open photo: ${img.alt}`}
                    >
                      <ResponsiveImage
                        name={img.name}
                        alt={img.alt}
                        sizes="(max-width: 700px) 50vw, 33vw"
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <p className="font-body text-sm text-[#63685E] italic">
            Four more photos are coming from the owner (a river rock bed at a shed, a front bed with
            hostas, a hemlock foundation bed, and the crew with a loaded bin). They will be added
            here as they arrive.
          </p>
        </div>
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-[#1F2E16]/95 flex items-center justify-center p-4 on-dark"
          onClick={close}
          data-testid="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer, image ${active + 1} of ${FLAT.length}`}
        >
          <button
            type="button"
            ref={closeBtnRef}
            className="absolute top-6 right-6 text-white p-2 border border-white/30 hover:bg-white hover:text-[#1F2E16]"
            onClick={(e) => { e.stopPropagation(); close(); }}
            data-testid="lightbox-close"
            aria-label="Close photo viewer"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            type="button"
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white p-3 border border-white/30 hover:bg-white hover:text-[#1F2E16]"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous photo"
            data-testid="lightbox-prev"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white p-3 border border-white/30 hover:bg-white hover:text-[#1F2E16]"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next photo"
            data-testid="lightbox-next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <ResponsiveImage
              name={FLAT[active].name}
              alt={FLAT[active].alt}
              sizes="90vw"
              className="w-full max-h-[80vh] object-contain"
            />
            <p className="mt-4 text-center font-sub text-white/90 max-w-3xl mx-auto">{FLAT[active].alt}</p>
          </div>
        </div>
      )}
    </div>
  );
}
