import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";

/**
 * The owner's actual direction, in his own words. Four points, nothing else.
 *
 * The previous version of this page (SWOT grid, SMART goal, KPIs, revenue
 * and retention targets, community partnerships) was invented for a school
 * assignment and has been deleted outright. Do not reintroduce revenue or
 * job-count targets, headcount, dated milestones, market share, competitor
 * comparisons, other neighbourhoods, certifications or percentages —
 * none of it was supplied.
 */
const CHAPTERS = [
  {
    lead: "Growing every service, not narrowing down.",
    body:
      "We would rather be the crew that can handle the whole yard than specialise in one corner of it. Cleanups, mulch, rock and interlock, planting, fence work, sod — all of it is growing together.",
  },
  {
    lead: "Started in Etobicoke. Working all over Toronto.",
    body:
      "The name got around one yard at a time, and now the trucks go wherever the work is. Still close enough to turn up when we said we would.",
  },
  {
    lead: "From one-off transformations to season-long care.",
    body:
      "Most of what we do is a yard that had gotten away from someone. The direction is more properties we look after right through the season, not just the once.",
  },
  {
    lead: "Three years out.",
    body:
      "The goal is for Blandi Land to be one of the names people in Etobicoke give each other when a neighbour asks who does their yard.",
  },
];

export default function StrategicPlanPage() {
  return (
    <div data-testid="strategic-plan-page">
      <PageHero
        eyebrow="Where we're headed"
        title="Where we're headed."
        image="/photos/mulch-ring-mature-pine-after-1400.jpg"
        testid="strategic-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="direction-chapters">
        <div className="tlb-container">
          <ol className="max-w-4xl space-y-16 md:space-y-24">
            {CHAPTERS.map((c, i) => (
              <li key={c.lead} data-testid={`chapter-${i}`}>
                <Reveal>
                  <div className="grid md:grid-cols-[6rem_1fr] gap-6 md:gap-10">
                    <div
                      className="font-heading font-extrabold text-5xl md:text-6xl leading-none text-transparent select-none"
                      style={{ WebkitTextStroke: "1.5px #476932" }}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-2xl md:text-4xl leading-[1.1] tracking-tight text-[#242823]">
                        {c.lead}
                      </h2>
                      <p className="mt-5 font-body text-base md:text-lg text-[#242823]/80 leading-relaxed max-w-2xl">
                        {c.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#1F2E16] text-white on-dark" data-testid="direction-cta">
        <div className="tlb-container py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading font-bold text-2xl md:text-4xl tracking-tight">
            Want your yard on that list?
          </h2>
          <Link
            to="/contact"
            className="tlb-btn-primary bg-[#B3C97F] text-[#1F2E16] hover:bg-white"
            data-testid="direction-cta-btn"
          >
            Request a quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
