import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { SectionHeader } from "../components/SectionHeader";

/*
 * Leadership & Community page.
 *
 * The previous version of this page was built around a "Green Communities
 * Program — for every 10 new customers we plant 1 tree" — plus stat tiles
 * for "trees planted", "community partners", "yard waste composted",
 * "battery-powered goal", and named partnerships with the City of
 * Etobicoke and local schools. The owner confirmed none of that is real
 * (it was carried over from the earlier mock brand), so it is removed
 * here per instruction. No replacement claims are invented.
 *
 * This page now renders as a placeholder shell until real leadership
 * bios and community involvement are supplied. Everything below is
 * clearly flagged.
 */

export default function CommunityPage() {
  return (
    <div data-testid="community-page">
      <PageHero
        eyebrow="Leadership & Community"
        title="Leadership & community"
        subtitle="Real leadership bios and any community involvement will live here. Nothing on this page has been ghost-written."
        image="/photos/mulch-ring-mature-pine-after-1400.jpg"
        testid="community-hero"
      />

      <section className="tlb-section bg-[#FCFCFA]" data-testid="community-placeholder">
        <div className="tlb-container max-w-3xl">
          <SectionHeader
            eyebrow="Page status"
            title={<>Content pending <span className="placeholder-chip">placeholder</span></>}
          />

          <div className="mt-8 border border-dashed border-[#476932] bg-[#F1F2ED] p-8" data-placeholder="true">
            <h3 className="font-sub font-semibold text-lg text-[#242823]">Awaiting from the owner:</h3>
            <ul className="mt-4 space-y-2 font-body text-sm text-[#242823]/85 list-disc list-inside">
              <li>Owner / crew bios (names, roles, one-line background)</li>
              <li>Any actual community involvement, if any — school partnerships, donation drives, cleanup days</li>
              <li>Whether the business wishes to make any environmental commitments on the site</li>
              <li>Any awards, association memberships, or accreditations to display</li>
            </ul>
            <p className="mt-6 font-body text-sm text-[#63685E]">
              Until those are supplied, nothing is displayed here. The previous "one tree per ten
              customers" program and its associated impact statistics have been removed at the
              owner's direction.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#1F2E16] text-white on-dark" data-testid="community-cta">
        <div className="tlb-container py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-heading font-bold text-2xl md:text-3xl">Want to work with us instead?</h2>
          <Link to="/contact" className="tlb-btn-primary bg-[#B3C97F] text-[#1F2E16] hover:bg-white" data-testid="community-cta-btn">
            Request a quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
