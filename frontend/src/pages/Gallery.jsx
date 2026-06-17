import React, { useState } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";
import { X } from "lucide-react";

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=85", caption: "Crisp residential mowing — Westdale" },
  { src: "https://images.unsplash.com/photo-1458245201577-fc8a130b8829?w=1200&q=85", caption: "Lawn mowing in action" },
  { src: "https://images.unsplash.com/photo-1592595896616-c37162298647?w=1200&q=85", caption: "Front yard landscaping transformation" },
  { src: "https://images.unsplash.com/photo-1625766924110-efbb2db1d1d0?w=1200&q=85", caption: "Garden design — Ancaster" },
  { src: "https://images.unsplash.com/photo-1647664876984-611e1666dc83?w=1200&q=85", caption: "Modern landscape redesign" },
  { src: "https://images.unsplash.com/photo-1655758267329-03260e74a860?w=1200&q=85", caption: "Curb-appeal makeover" },
  { src: "https://images.unsplash.com/photo-1771749372380-ac5248a2d183?w=1200&q=85", caption: "Lush manicured backyard" },
  { src: "https://images.unsplash.com/photo-1774268502954-5eaa71c76147?w=1200&q=85", caption: "Tidy commercial frontage" },
  { src: "https://images.pexels.com/photos/28965891/pexels-photo-28965891.jpeg", caption: "Crew member at work" },
  { src: "https://images.unsplash.com/photo-1734079692160-fcbe4be6ab96?w=1200&q=85", caption: "Professional in the field" },
  { src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=85", caption: "Backyard transformation" },
  { src: "https://images.unsplash.com/photo-1444392061186-9fc38f84f726?w=1200&q=85", caption: "Equipment ready for the day" },
];

export default function GalleryPage() {
  const [active, setActive] = useState(null);

  return (
    <div data-testid="gallery-page">
      <PageHero
        eyebrow="Gallery"
        title="The work speaks for itself."
        subtitle="A look at recent transformations, weekly cuts and the people behind every lawn."
        image="https://images.unsplash.com/photo-1771749372380-ac5248a2d183?w=1920&q=85"
        testid="gallery-hero"
      />

      <section className="tlb-section bg-white" data-testid="gallery-grid-section">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="Portfolio"
            title="A growing collection of fresh cuts."
          />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12" data-testid="gallery-grid">
            {IMAGES.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className="group relative block overflow-hidden aspect-[4/5] bg-[#F6F8F5]"
                data-testid={`gallery-item-${i}`}
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="font-sub font-semibold text-white text-sm">{img.caption}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
          data-testid="gallery-lightbox"
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-white p-2"
            onClick={() => setActive(null)}
            data-testid="lightbox-close"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={IMAGES[active].src} alt={IMAGES[active].caption} className="w-full max-h-[80vh] object-contain" />
            <p className="mt-4 text-center font-sub text-white/90">{IMAGES[active].caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
