import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Instagram, Mail } from "lucide-react";
import { ResponsiveImage } from "../components/ResponsiveImage";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import { SectionHeader } from "../components/SectionHeader";
import { Reveal } from "../components/Reveal";
import { FeaturedProject } from "../components/FeaturedProject";
import { Reviews } from "../components/Reviews";
import { QUOTE_MAILTO } from "../lib/contact";
// Reviews component is parked in components/Reviews.jsx and intentionally
// NOT rendered — it stays out of the page until real Google reviews are
// supplied by the owner. No placeholder cards, no sample testimonials.


export default function HomePage() {
  // The hero photo layer lives outside #root, so React owns only its
  // visibility: shown on this route, hidden on every other one.
  useEffect(() => {
    const layer = document.getElementById("hero-photo");
    if (!layer) return;
    layer.style.display = "";
    return () => {
      layer.style.display = "none";
    };
  }, []);

  return (
    <div data-testid="home-page">
      {/* HERO — the photo is the #hero-photo layer in public/index.html,
          outside #root. React must NOT render an <img> here: the empty
          .hero-photo-slot reserves exactly the space the layer occupies.
          Geometry lives in --chrome-h / --hero-pad-t / --hero-img-h. */}
      <section className="tlb-hero relative text-white on-dark" data-testid="home-hero">
        <div className="tlb-container grid lg:grid-cols-2 gap-10 items-center pb-16">
          <div className="hero-photo-slot order-first lg:order-last" aria-hidden="true" />
          <div className="lg:order-first">
            <div className="inline-flex items-center gap-2 bg-[#476932] text-white px-4 py-2 mb-7">
              <MapPin className="w-4 h-4 text-[#B3C97F]" />
              <span className="font-sub font-semibold text-xs uppercase tracking-[0.3em]">
                Started in Etobicoke · All over Toronto
              </span>
            </div>

            <h1
              className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight"
              data-testid="hero-title"
            >
              <span className="block">Landscape design</span>
              <span className="block">&amp; maintenance,</span>
              <span className="block text-[#B3C97F]">built to last.</span>
            </h1>

            <p
              className="mt-7 font-body text-base md:text-lg text-white/90 max-w-xl leading-relaxed"
              data-testid="hero-subtitle"
            >
              Cleanups, mulch, planting, sod, stone and staining — done properly all over Toronto.
              Real crew, real photos, real work.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={QUOTE_MAILTO}
                className="tlb-btn-primary tlb-btn-sheen bg-[#B3C97F] text-[#1F2E16] hover:bg-white"
                data-testid="hero-quote-cta"
              >
                Email us now
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+14379228301"
                className="tlb-btn-outline border-white text-white bg-transparent hover:bg-white hover:text-[#1F2E16]"
                data-testid="hero-call-cta"
              >
                Call (437) 922-8301
              </a>
            </div>

            <div className="mt-9 flex items-center gap-3 text-sm font-body text-white/80">
              <Instagram className="w-4 h-4 text-[#B3C97F]" />
              <a
                href="https://www.instagram.com/blandi_land"
                target="_blank"
                rel="me noopener"
                aria-label="Blandi Land on Instagram (@blandi_land)"
                className="hover:text-white"
              >
                See our latest jobs on @blandi_land
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Verified stats — owner-confirmed only. Static: mirrored in the shell,
          so it must not animate on hydration. */}
      <div
        className="bg-[#1F2E16] text-white on-dark border-t border-white/15"
        data-testid="hero-verified-stats"
      >
        <div className="tlb-container grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 text-center sm:text-left">
          {[
            { v: "3 yrs", l: "Combined crew experience" },
            { v: "100+", l: "Clients served all over Toronto" },
            { v: "12", l: "Services offered" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-heading font-extrabold text-3xl text-[#B3C97F]">{s.v}</div>
              <div className="font-sub text-xs uppercase tracking-widest mt-1 text-white/80">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHAT WE DO */}
      <section className="tlb-section bg-[#FCFCFA]" data-testid="promo-section">
        <div className="tlb-container grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <Reveal>
              <SectionHeader
                eyebrow="What We Do"
                title="Design, plant, clean, stain, repeat."
                subtitle="Blandi Land handles the outdoor work homeowners either don't have time for or don't want to do twice. Every job is delivered by the same crew, start to finish."
                testid="promo-header"
              />
            </Reveal>
            <ul className="mt-8 space-y-4 font-body text-base text-[#242823]">
              {[
                "One crew, one point of contact",
                "Straight quotes. A number, what it includes, and what it doesn't. No surprises on the invoice.",
                "Real photos of our actual jobs — no stock imagery",
                "Started in Etobicoke — now working all over Toronto",
              ].map((t, i) => (
                <Reveal key={t} delay={i * 0.07} y={16}>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 flex-shrink-0 w-5 h-5 bg-[#476932] text-white inline-flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                    {t}
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.3}>
              <div className="mt-9">
                <Link
                  to="/services"
                  className="tlb-link text-[#476932] inline-flex items-center gap-2 border-b-2 border-[#476932] pb-1"
                  data-testid="promo-services-link"
                >
                  See all 12 services <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="tlb-frame">
            <ResponsiveImage
              name="river-rock-backyard-patio"
              alt="River rock spread around stone slabs with hydrangeas along a freshly stained cedar fence"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="w-full h-auto"
              testid="promo-image"
            />
          </Reveal>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="tlb-section bg-[#F1F2ED]" data-testid="before-after-section">
        <div className="tlb-container">
          <Reveal>
            <SectionHeader
              eyebrow="Before &amp; After"
              title="One backyard, one afternoon of work."
              subtitle="The same yard, same angle. Overgrowth pulled, pavers swept clean. Drag the handle to reveal."
              align="center"
            />
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-14">
              <BeforeAfterSlider />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PROJECT — owner's most notable job to date */}
      <FeaturedProject />

      {/* REVIEWS — real reviews only. See the note in components/Reviews.jsx. */}
      <Reviews />

      {/* FINAL CTA */}
      <section className="bg-[#242823] text-white on-dark" data-testid="final-cta-section">
        <div className="tlb-container py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-8">
          <Reveal>
            <h2 className="font-heading font-bold text-2xl md:text-4xl tracking-tight">
              Ready to book a walk-through?
            </h2>
            <p className="font-body text-white/80 mt-2">
              Tell us what the yard needs and we'll come back within two business days.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={QUOTE_MAILTO}
              className="tlb-btn-primary tlb-btn-sheen bg-[#B3C97F] text-[#1F2E16] hover:bg-white"
              data-testid="final-cta"
            >
              Email us now <Mail className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
