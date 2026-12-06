import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";
import { HardscapeVideo } from "../components/HardscapeVideo";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { Reveal } from "../components/Reveal";
import { QUOTE_MAILTO } from "../lib/contact";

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
  // Added Dec 2026. No set price on purpose: the owner prices it per job.
  { title: "Hardscaping", desc: "Patios, walkways and stone features, built by the same crew from layout to clean-up. Priced as part of your quote.", link: { to: "#hardscaping", label: "See how we build it" } },
];

const HARDSCAPE_MAILTO =
  "mailto:blandilandscaping@gmail.com?subject=Hardscaping%20quote%20%E2%80%94%20Blandi%20Land&body=Hi%20Blandi%20Land%2C%0A%0AI%27d%20like%20a%20hardscaping%20quote.%0A%0AName%3A%0AAddress%20or%20area%3A%0APhone%3A%0AWhat%20I%27m%20thinking%20of%20%28patio%2C%20walkway%2C%20stone%20feature%29%3A%0ARough%20size%3A%0A%0A%28Photos%20of%20the%20space%20help%20a%20lot%20%E2%80%94%20feel%20free%20to%20attach%20a%20few.%29%0A%0AThanks%21%0A";

const HARDSCAPE_STEPS = [
  { title: "Mark it out.", desc: "We lay out the shape on site with you, so you see exactly where it goes." },
  { title: "Dig and prep.", desc: "Turf and soil come out and the base goes in." },
  { title: "Lay the stone.", desc: "Set, cut and fitted by the same crew, start to finish." },
  { title: "Finish and clean up.", desc: "Joints filled, edges tidied, yard left clean." },
];

export default function ServicesPage() {
  return (
    <div data-testid="services-page">
      <PageHero
        eyebrow="Our Services"
        title="Thirteen services. One crew."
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
                  {s.link && (
                    <Link
                      to={s.link.to}
                      className="mt-4 inline-flex items-center gap-1.5 font-sub font-semibold text-sm text-[#476932] border-b-2 border-[#476932] pb-0.5"
                      data-testid={`service-link-${i}`}
                    >
                      {s.link.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HARDSCAPING — newest service, priced in the quote */}
      <section
        id="hardscaping"
        className="tlb-section bg-[#EEF3E4] border-y border-[#DCE5CB]"
        data-testid="services-hardscaping"
      >
        <div className="tlb-container grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                eyebrow="Hardscaping"
                title="Now building hardscapes."
                subtitle="Patios, walkways and stone features, built by the same crew that looks after the rest of your yard. Every hardscaping job is priced in your quote: size, materials and site prep all factor in."
                testid="hardscaping-header"
              />
            </Reveal>
            <ol className="mt-9 space-y-5">
              {HARDSCAPE_STEPS.map((st, i) => (
                <Reveal key={st.title} delay={i * 0.07} y={16}>
                  <li className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-9 h-9 bg-[#476932] text-white font-heading font-bold inline-flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="font-body text-base text-[#242823] leading-relaxed pt-1">
                      <strong className="font-sub font-semibold">{st.title}</strong> {st.desc}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={HARDSCAPE_MAILTO}
                  className="tlb-btn-primary tlb-btn-sheen bg-[#B3C97F] text-[#1F2E16] hover:bg-white"
                  data-testid="hardscaping-quote-btn"
                >
                  Add hardscaping to your quote <Mail className="w-4 h-4" />
                </a>
                <Link
                  to="/gallery#hardscaping"
                  className="tlb-link text-[#476932] inline-flex items-center gap-2 border-b-2 border-[#476932] pb-1"
                  data-testid="hardscaping-gallery-link"
                >
                  See it in the gallery <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5 w-full max-w-[380px] mx-auto" delay={0.1} y={26}>
            <HardscapeVideo testid="services-hardscape-video" />
          </Reveal>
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
          <a href={QUOTE_MAILTO} className="tlb-btn-primary bg-[#B3C97F] text-[#1F2E16] hover:bg-white" data-testid="services-cta-btn">
            Email us a photo <Mail className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
