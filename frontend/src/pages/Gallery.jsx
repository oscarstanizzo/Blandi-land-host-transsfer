import React, { useState, useEffect, useRef, useCallback } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { Reveal } from "../components/Reveal";
import { HardscapeVideo } from "../components/HardscapeVideo";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Real photos only — every file in /public/photos was supplied by the owner.
// The two "backyard-transformation-*" files are reserved for the Home
// before/after slider and intentionally NOT duplicated here.
const GROUPS = [
  {
    // Newest service. The clip plays inline; only the photos open in the viewer.
    id: "hardscaping",
    heading: "Hardscaping",
    video: true,
    items: [
      { name: "hardscape-patio-finished", alt: "After: finished patio of large grey slabs, edged in river rock along a stained wood fence." },
      { name: "hardscape-patio-wide",     alt: "After: the new slab patio in the corner of the yard from across the lawn, river rock border and maple tree behind." },
    ],
  },
  {
    heading: "Featured project — before & after",
    items: [
      { name: "featured-deck-before", alt: "Backyard before the work: weeds and groundcover grown up through the beds beneath a weathered deck, a stack of cut logs against the tree." },
      { name: "featured-tree-bed-during", alt: "Mid-job: the bed around the spruce cleared back to bare soil, clippings on the ground and the timber retaining wall exposed." },
      { name: "featured-deck-after", alt: "The finished backyard: black mulch beds cut in a clean curve around new plantings, stone steps re-set and the lawn restored." },
      { name: "featured-cedar-hedge-after", alt: "Row of cedars planted along the property line in a fresh black mulch strip, edged clean against the lawn." },
    ],
  },
  {
    heading: "Front foundation bed — before & after",
    items: [
      { name: "foundation-bed-before", alt: "Before: the foundation bed of a stone house grown over with ferns and weeds, spilling onto the walkway." },
      { name: "foundation-bed-after", alt: "After: the same foundation bed cleared and replanted with hostas and grasses, soil levelled and the walkway swept clean." },
    ],
  },
  {
    heading: "Mulch & beds",
    items: [
      { name: "mulch-backyard-japanese-maple", alt: "Backyard bed finished in fresh black mulch around a Japanese maple, edged with river rock against a flagstone patio." },
      { name: "mulch-ring-fabric-during",     alt: "Work in progress: landscape fabric cut and pinned in a circle around a mature front-yard tree, ready for the mulch to go on." },
      { name: "mulch-ring-mature-pine-after", alt: "Finished mulch ring around a mature pine, edged in a clean circle against the surrounding lawn." },
      { name: "mulch-bed-spruce-timber-wall", alt: "Black mulch bed laid the length of a timber retaining wall, wrapped around mature spruce trunks with stepping stones set through it." },
      { name: "mulch-bed-picket-fence",       alt: "Curved mulch bed running along a white picket fence, newly planted shrubs spaced out against a clean lawn edge." },
      { name: "foundation-bed-hydrangeas",    alt: "Foundation bed of a brick bungalow topped with fresh black mulch, hydrangeas planted in a row beneath a clipped evergreen." },
    ],
  },
  {
    heading: "Rock & stone",
    items: [
      { name: "river-rock-backyard-patio",       alt: "Backyard finished in river rock around stone slabs, with hydrangeas planted along a freshly stained cedar fence." },
      { name: "hero-front-yard-armour-stone",    alt: "Armour stone retaining wall built into a sloped front yard, with mulched beds planted above it." },
      { name: "river-rock-shed-tree",            alt: "White river rock bed laid around a large tree trunk beside a garden shed, edged in a clean line against the lawn." },
      { name: "cedars-rock-strip-fence-line",    alt: "Cedars planted the length of a back fence with a river rock strip run along the base of the fence line." },
    ],
  },
  {
    heading: "Planting & design",
    items: [
      { name: "new-planting-timber-edge",     alt: "New planting bed between an interlock walkway and a timber edge, freshly mulched with young shrubs spaced for growth." },
      { name: "front-bed-hydrangeas-street",  alt: "Front-yard island bed mulched black and planted with white hydrangeas around a boulevard tree." },
      { name: "front-beds-hostas-river-rock", alt: "Front yard with mulched beds of hostas under a Japanese maple and a patch of river rock set into the planting." },
    ],
  },
  {
    heading: "Cleanups & clear-outs",
    items: [
      { name: "noah-loaded-bin", alt: "Noah beside a disposal bin loaded with lumber, board and old fixtures cleared out of a property." },
    ],
  },
  {
    heading: "Fence & hedge",
    items: [
      { name: "cedar-hedge-stained-fence", alt: "Row of emerald cedars planted as a privacy hedge along a new cedar fence, beside a grey composite deck." },
      { name: "cedars-rock-strip-hostas", alt: "Cedars planted the length of a weathered backyard fence in a river rock strip, with hostas massed under the tree and the lawn edged clean against the stone." },
    ],
  },
];

// Flatten with a stable index so the lightbox can navigate across groups.
const FLAT = GROUPS.flatMap((g) => g.items);
const FLAT_INDEX = new Map(FLAT.map((item, i) => [item, i]));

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
        subtitle="Recent work all over Toronto. Nothing on this page is stock imagery."
        image="/photos/river-rock-backyard-patio-1400.jpg"
        testid="gallery-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="gallery-grid-section">
        <div className="tlb-container space-y-16 md:space-y-24">
          {GROUPS.map((group, gi) => (
            <div
              key={group.heading}
              id={group.id}
              data-testid={`gallery-group-${gi}`}
            >
              <Reveal>
                <SectionHeader
                  eyebrow={`${group.video ? "1 video · " : ""}${group.items.length} ${group.items.length === 1 ? "photo" : "photos"}`}
                  title={group.heading}
                />
              </Reveal>
              {group.video ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 items-start">
                  <Reveal className="col-span-2 md:col-span-1 w-full max-w-[380px] mx-auto md:max-w-none" y={22}>
                    <HardscapeVideo testid="gallery-hardscape-video" />
                  </Reveal>
                  {group.items.map((img, ii) => {
                    const flatIdx = FLAT_INDEX.get(img);
                    return (
                      <Reveal key={img.name} delay={(ii + 1) * 0.09} y={22}>
                        <button
                          type="button"
                          onClick={(e) => openAt(flatIdx, e.currentTarget)}
                          className="group relative block w-full aspect-[9/16] overflow-hidden bg-[#F1F2ED] border border-[#E2E4DD]"
                          data-testid={`gallery-item-${flatIdx}`}
                          aria-label={`Open photo: ${img.alt}`}
                        >
                          <ResponsiveImage
                            name={img.name}
                            alt={img.alt}
                            sizes="(max-width: 768px) 50vw, 33vw"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                          />
                          <span className="tlb-spotlight opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                        </button>
                      </Reveal>
                    );
                  })}
                </div>
              ) : (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                {group.items.map((img, ii) => {
                  const flatIdx = FLAT_INDEX.get(img);
                  return (
                    <Reveal key={img.name} delay={(ii % 3) * 0.09} y={22}>
                      <button
                        type="button"
                        onClick={(e) => openAt(flatIdx, e.currentTarget)}
                        className="group relative block w-full overflow-hidden bg-[#F1F2ED] border border-[#E2E4DD]"
                        data-testid={`gallery-item-${flatIdx}`}
                        aria-label={`Open photo: ${img.alt}`}
                      >
                        <ResponsiveImage
                          name={img.name}
                          alt={img.alt}
                          sizes="(max-width: 700px) 50vw, 33vw"
                          className="w-full h-64 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                        />
                        <span className="tlb-spotlight opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                      </button>
                    </Reveal>
                  );
                })}
              </div>
              )}
            </div>
          ))}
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
