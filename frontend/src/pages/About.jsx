import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { Reveal } from "../components/Reveal";

/**
 * Cut from this page, and not to be reinstated without the owner's word:
 *  - the founding story ("polished as a barber's haircut") — Lawn Barber copy
 *  - the mission and vision statements — school-assignment boilerplate
 *  - the five-value grid, including "uniformed, insured, and trained crews"
 *    (insurance is the highest-liability sentence on the site)
 *  - "family-rooted"
 *  - "native plant choices" — nothing supplied mentions native planting
 * "Handled properly" disposal was reworded to what the owner actually says:
 * he clears it and hauls it away.
 */
const POINTS = [
  {
    lead: "We clean up after ourselves.",
    body: "The job isn't done until the driveway's swept and the debris is gone.",
  },
  {
    lead: "One crew, start to finish.",
    body: "No subcontractors you've never met showing up in your backyard.",
  },
  {
    lead: "Straight quotes.",
    body: "A number, what it includes, and what it doesn't. No surprises on the invoice.",
  },
];

export default function AboutPage() {
  return (
    <div data-testid="about-page">
      <PageHero
        eyebrow="About"
        title="Started in Etobicoke. Working all over Toronto."
        image="/photos/mulch-backyard-japanese-maple-1400.jpg"
        testid="about-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="about-intro">
        <div className="tlb-container grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-heading font-bold text-2xl md:text-4xl leading-[1.15] tracking-tight text-[#242823]">
                Blandi Land does landscaping and property maintenance all over Toronto. It started in Etobicoke, and the trucks now go wherever the work is.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 font-body text-base md:text-lg text-[#242823]/80 leading-relaxed max-w-2xl">
                Cleanups, mulch, rock and interlock, planting, fence work and sod — one-time
                transformations or every-week upkeep. Most jobs are a mix. Tell us what's
                bothering you about the yard and we'll tell you what it takes.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <figure>
                <div className="tlb-frame relative">
                  <ResponsiveImage
                    name="noah-loaded-bin"
                    alt="Noah standing beside a disposal bin loaded with lumber, board and old fixtures cleared out of a job"
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="w-full h-auto"
                    testid="about-image"
                  />
                  <span className="tlb-spotlight" aria-hidden="true" />
                </div>
                <figcaption className="mt-3 font-sub text-xs uppercase tracking-widest text-[#63685E]">
                  <span className="text-[#476932] font-semibold">Noah</span>
                  <span className="mx-2 opacity-40">/</span>
                  <span className="normal-case tracking-normal font-body text-sm text-[#242823]/75">
                    Bin loaded at the end of a clear-out. It leaves with us.
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="tlb-section bg-[#1F2E16] text-white on-dark" data-testid="about-points">
        <div className="tlb-container">
          <ol className="max-w-4xl space-y-14 md:space-y-20">
            {POINTS.map((p, i) => (
              <li key={p.lead} data-testid={`about-point-${i}`}>
                <Reveal>
                  <div className="grid md:grid-cols-[6rem_1fr] gap-5 md:gap-10">
                    <div
                      className="font-heading font-extrabold text-5xl md:text-6xl leading-none text-transparent select-none"
                      style={{ WebkitTextStroke: "1.5px #B3C97F" }}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-2xl md:text-4xl leading-[1.1] tracking-tight">
                        {p.lead}
                      </h2>
                      <p className="mt-4 font-body text-base md:text-lg text-white/85 leading-relaxed max-w-2xl">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#242823] text-white on-dark" data-testid="about-cta">
        <div className="tlb-container py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading font-bold text-2xl md:text-4xl tracking-tight">
            Tell us what the yard needs.
          </h2>
          <Link
            to="/contact"
            className="tlb-btn-primary bg-[#B3C97F] text-[#1F2E16] hover:bg-white"
            data-testid="about-cta-btn"
          >
            Get in touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
