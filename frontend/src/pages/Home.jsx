import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Instagram } from "lucide-react";
import { ResponsiveImage } from "../components/ResponsiveImage";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import { SectionHeader } from "../components/SectionHeader";

const HERO_SIZES = "(max-width: 900px) 100vw, 900px";

export default function HomePage() {
  return (
    <div data-testid="home-page">
      {/* HERO — portrait photo, real client work, high-priority load */}
      <section className="relative bg-[#1F2E16] text-white on-dark overflow-hidden" data-testid="home-hero">
        <div className="tlb-container grid lg:grid-cols-12 gap-10 items-center py-16 md:py-24">
          <div className="lg:col-span-6 tlb-fade-up">
            <div className="inline-flex items-center gap-2 bg-[#476932] text-white px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-[#B3C97F]" />
              <span className="font-sub font-semibold text-xs uppercase tracking-[0.3em]">
                Etobicoke · Toronto
              </span>
            </div>
            <h1
              className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[0.98] tracking-tight"
              data-testid="hero-title"
            >
              Landscape design<br />
              &amp; maintenance,<br />
              <span className="text-[#B3C97F]">built to last.</span>
            </h1>
            <p className="mt-6 font-body text-base md:text-lg text-white/90 max-w-xl leading-relaxed" data-testid="hero-subtitle">
              Cleanups, mulch, planting, sod, stone and staining — done properly across Etobicoke.
              Real crew, real photos, real work.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="tlb-btn-primary bg-[#B3C97F] text-[#1F2E16] hover:bg-white" data-testid="hero-quote-cta">
                Request a Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:+14379228301" className="tlb-btn-outline border-white text-white bg-transparent hover:bg-white hover:text-[#1F2E16]" data-testid="hero-call-cta">
                Call (437) 922-8301
              </a>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm font-body text-white/80">
              <Instagram className="w-4 h-4 text-[#B3C97F]" />
              <a href="https://www.instagram.com/blandi_land" target="_blank" rel="me noopener" aria-label="Blandi Land on Instagram (@blandi_land)" className="hover:text-white">
                See our latest jobs on @blandi_land
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative border border-white/20 bg-[#242823]">
              <ResponsiveImage
                name="hero-front-yard-armour-stone"
                alt="Armour stone retaining wall, dark mulch bed, pink hydrangeas and hostas along a residential front yard"
                sizes={HERO_SIZES}
                className="w-full h-auto"
                priority
                testid="hero-image"
              />
            </div>
          </div>
        </div>
        {/* Verified stat strip — owner-confirmed only */}
        <div className="border-t border-white/15" data-testid="hero-verified-stats">
          <div className="tlb-container grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 text-center sm:text-left">
            <div>
              <div className="font-heading font-extrabold text-3xl text-[#B3C97F]">3 yrs</div>
              <div className="font-sub text-xs uppercase tracking-widest mt-1 text-white/80">Combined crew experience</div>
            </div>
            <div>
              <div className="font-heading font-extrabold text-3xl text-[#B3C97F]">100+</div>
              <div className="font-sub text-xs uppercase tracking-widest mt-1 text-white/80">Clients served across Etobicoke</div>
            </div>
            <div>
              <div className="font-heading font-extrabold text-3xl text-[#B3C97F]">12</div>
              <div className="font-sub text-xs uppercase tracking-widest mt-1 text-white/80">Services offered</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMO BAND — simple, no invented stats */}
      <section className="tlb-section bg-[#FCFCFA]" data-testid="promo-section">
        <div className="tlb-container grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeader
              eyebrow="What We Do"
              title="Design, plant, clean, stain, repeat."
              subtitle="Blandi Land handles the outdoor work homeowners either don't have time for or don't want to do twice. Every job is delivered by the crew you see in the photos on this site."
              testid="promo-header"
            />
            <ul className="mt-8 space-y-3 font-body text-base text-[#242823]">
              {[
                "One crew, one point of contact",
                "Fair, up-front pricing before any work starts",
                "Real photos of our actual jobs — no stock imagery",
                "Serving Etobicoke and West Toronto",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-5 h-5 bg-[#476932] text-white inline-flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to="/services" className="tlb-link text-[#476932] inline-flex items-center gap-2 border-b-2 border-[#476932] pb-1" data-testid="promo-services-link">
                See all 12 services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div>
            <ResponsiveImage
              name="river-rock-backyard-patio"
              alt="River rock spread around stone slabs with hydrangeas along a freshly stained cedar fence"
              sizes="(max-width: 900px) 100vw, 600px"
              className="w-full h-auto"
              testid="promo-image"
            />
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="tlb-section bg-[#F1F2ED]" data-testid="before-after-section">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="Before &amp; After"
            title="One backyard, one afternoon of work."
            subtitle="The same yard, same angle. Overgrowth pulled, pavers swept clean. Drag the handle to reveal."
            align="center"
          />
          <div className="mt-14">
            <BeforeAfterSlider />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — none real yet. Wrapped in explicit HTML comment per rule. */}
      {/* ⚠️ PLACEHOLDER REVIEWS — REPLACE WITH REAL GOOGLE REVIEWS BEFORE LAUNCH ⚠️ */}
      <section className="tlb-section bg-[#FCFCFA]" data-testid="testimonials-section">
        <div className="tlb-container">
          <SectionHeader
            eyebrow="Reviews"
            title={<>Reviews will appear here <span className="placeholder-chip">placeholder</span></>}
            subtitle="No real reviews have been supplied yet. Placeholder card below is not shipped copy — it exists only so the layout can be signed off. Replace with real Google reviews before launch."
            align="center"
          />
          <div className="grid md:grid-cols-1 gap-6 mt-10 max-w-2xl mx-auto">
            <div className="tlb-card border-dashed" data-testid="testimonial-placeholder" data-placeholder="true">
              <p className="font-body text-base text-[#242823]/85 leading-relaxed italic">
                "Real customer review will go here."
              </p>
              <div className="mt-6 pt-6 border-t border-[#E2E4DD]">
                <div className="font-sub font-semibold text-[#242823]">Real name pending <span className="placeholder-chip">placeholder</span></div>
                <div className="font-body text-sm text-[#63685E]">Etobicoke</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ⚠️ END PLACEHOLDER REVIEWS ⚠️ */}

      {/* FINAL CTA */}
      <section className="bg-[#242823] text-white on-dark" data-testid="final-cta-section">
        <div className="tlb-container py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-heading font-bold text-2xl md:text-4xl tracking-tight">
              Ready to book a walk-through?
            </h2>
            <p className="font-body text-white/80 mt-2">
              Free, no-obligation quote. Usually replied to within a day.
            </p>
          </div>
          <Link to="/contact" className="tlb-btn-primary bg-[#B3C97F] text-[#1F2E16] hover:bg-white" data-testid="final-cta">
            Request a Free Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
