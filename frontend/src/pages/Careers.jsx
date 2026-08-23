import React from "react";
import { Mail } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";

/**
 * Deliberately one true sentence.
 *
 * Nothing about pay, benefits, training, advancement or hiring process is
 * published because none of it was supplied. The page also does not claim
 * the business is hiring or that it isn't — the owner does not know yet,
 * and either claim goes stale.
 *
 * There is no application form on purpose: a mailto carries none of the
 * obligations that storing applicants' personal data does.
 */
export default function CareersPage() {
  return (
    <div data-testid="careers-page">
      <PageHero
        eyebrow="Careers"
        title="Working with us."
        image="/photos/new-planting-timber-edge-1400.jpg"
        testid="careers-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="careers-body">
        <div className="tlb-container max-w-3xl">
          <Reveal>
            <p className="font-heading font-bold text-2xl md:text-4xl leading-[1.15] tracking-tight text-[#242823]">
              We take people on when the work is there. If you have landscaping experience
              and want to be considered, send us a note.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <a
              href="mailto:blandilandsscaping@gmail.com"
              className="mt-10 inline-flex items-center gap-3 font-sub font-semibold text-base md:text-lg text-[#476932] border-b-2 border-[#476932] pb-1 hover:text-[#1F2E16] hover:border-[#1F2E16] transition-colors"
              data-testid="careers-email"
            >
              <Mail className="w-5 h-5" /> blandilandsscaping@gmail.com
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
