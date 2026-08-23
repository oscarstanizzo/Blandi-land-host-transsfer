import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { Reveal } from "../components/Reveal";

// Client's own words. Do not rewrite.
const SERVICES = [
  { title: "Yard cleanups & junk removal", desc: "Overgrowth, dead plants, brush, old structures. We clear it and haul it away, so you're not left with a pile." },
  { title: "Mulch", desc: "Fresh black mulch, cut edges, clean lines. The single fastest way to make a property look maintained." },
  { title: "Flowerbed maintenance", desc: "Weekly or biweekly. Weeding, edging, deadheading, seasonal swaps. You stop thinking about it." },
  { title: "Garden design & planting", desc: "Beds planned around your light, your soil and how much upkeep you actually want. Shrubs, perennials, privacy hedging." },
  { title: "Tree & shrub installation", desc: "Sourced, placed and planted properly, with the first season's care explained so it survives." },
  { title: "River rock & interlock", desc: "Rock beds, stone paths, patios and walkways. Low-maintenance ground that still looks designed." },
  { title: "Fence staining & repair", desc: "Stripping, staining, re-staining, board replacement. A stained fence changes a yard more than most people expect." },
  { title: "Pressure washing", desc: "Siding, walkways, patios, decks. Removes the grey film you stopped noticing years ago." },
  { title: "Sod", desc: "Old turf stripped, soil graded and topped up, fresh rolls laid tight so the seams close. A finished lawn the same day, as long as you water it." },
  { title: "Lawn overseeding", desc: "Thicker grass, thinner patches filled in, stronger roots. Fall is the right window." },
  { title: "Hedge & cedar trimming", desc: "Shaped, evened out, cleaned up underneath. Overgrown cedars are the fastest-aging thing on a property." },
  { title: "Pest spray", desc: "Treatment for the bugs eating your plantings, applied so it doesn't take the garden with it." },
];

export default function ServicesPage() {
  return (
    <div data-testid="services-page">
      <PageHero
        eyebrow="Our Services"
        title="Twelve services. One crew."
        subtitle="Most jobs are a mix. Tell us what's bothering you about the yard and we'll tell you what it takes."
        image="/photos/mulch-backyard-japanese-maple-1400.jpg"
        testid="services-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="services-grid-section">
        <div className="tlb-container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} y={22}>
                <article
                  className="h-full bg-white border border-[#E2E4DD] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-24px_rgba(31,46,22,0.45)] hover:border-[#476932]"
                  data-testid={`service-detail-${i}`}
                >
                  <div className="font-heading font-extrabold text-2xl text-[#B3C97F] leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-3 font-sub font-semibold text-xl text-[#242823]">{s.title}</h3>
                  <p className="mt-3 font-body text-sm text-[#242823]/80 leading-relaxed">{s.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview strip */}
      <section className="tlb-section bg-[#F1F2ED]" data-testid="services-gallery-strip">
        <div className="tlb-container grid md:grid-cols-3 gap-4">
          <Reveal className="tlb-frame">
            <ResponsiveImage
              name="new-planting-timber-edge"
              alt="New planting bed between an interlock walkway and a timber edge, freshly mulched"
              sizes="(max-width: 700px) 100vw, 33vw"
              className="w-full h-auto"
            />
          </Reveal>
          <Reveal delay={0.1} className="tlb-frame">
            <ResponsiveImage
              name="cedar-hedge-stained-fence"
              alt="Emerald cedars planted as a privacy hedge along a new cedar fence, grey composite deck"
              sizes="(max-width: 700px) 100vw, 33vw"
              className="w-full h-auto"
            />
          </Reveal>
          <Reveal delay={0.2} className="tlb-frame">
            <ResponsiveImage
              name="mulch-ring-mature-pine-after"
              alt="Finished mulch ring around a mature pine, edged clean against the lawn"
              sizes="(max-width: 700px) 100vw, 33vw"
              className="w-full h-auto"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-[#1F2E16] text-white on-dark" data-testid="services-cta">
        <div className="tlb-container py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading font-bold text-2xl md:text-4xl">Not sure which one you need?</h2>
          <Link to="/contact" className="tlb-btn-primary bg-[#B3C97F] text-[#1F2E16] hover:bg-white" data-testid="services-cta-btn">
            Send us a photo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
