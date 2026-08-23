import React from "react";
import { Star, ExternalLink } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

/**
 * REAL reviews only. Every entry here must be a review a real customer
 * actually left, quoted verbatim, with the name they left it under.
 *
 * Do NOT write filler reviews to pad this out — not "example" ones, not
 * "temporary" ones, not "just for the layout" ones. Fabricated reviews on a
 * trades site are a misleading representation under the Competition Act
 * (s.74.01) and a Google policy violation that can suspend the Business
 * Profile and demote the whole domain in search. This has been asked for
 * three times and declined three times; it stays declined.
 *
 * No schema.org Review / AggregateRating markup until there are enough real
 * reviews to aggregate honestly.
 */
const REVIEWS = [
  {
    quote: "Noah was a wonderful and respectful worker. He did a fantastic job!!",
    name: "Larissa",
    source: "Google review",
  },
];

// Google search for the business — the review panel opens from here.
// If the owner sends his Google Business Profile Place ID, swap this for
// https://search.google.com/local/writereview?placeid=<ID>, which drops the
// customer straight into the star-rating box with no searching.
const WRITE_REVIEW_URL =
  "https://www.google.com/search?q=Blandi+Land+landscaping+Toronto";

export const Reviews = () => (
  <section className="tlb-section bg-[#F1F2ED]" data-testid="reviews-section">
    <div className="tlb-container">
      <Reveal>
        <SectionHeader
          eyebrow="Reviews"
          title="What our customers say."
          align="center"
        />
      </Reveal>

      {REVIEWS.length > 0 && (
        <div
          className={`mt-14 grid gap-6 ${
            REVIEWS.length === 1 ? "max-w-2xl mx-auto" : "md:grid-cols-3"
          }`}
        >
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name + i} delay={i * 0.08}>
              <figure
                className="bg-white border border-[#E2E4DD] p-9 h-full"
                data-testid={`review-${i}`}
              >
                <div className="flex gap-1 text-[#476932]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 font-heading font-bold text-xl md:text-2xl leading-snug text-[#242823]">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-6 pt-6 border-t border-[#E2E4DD] font-sub font-semibold text-[#242823]">
                  {r.name}
                  <span className="block font-body text-sm text-[#63685E]">{r.source}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}

      <Reveal delay={0.12}>
        <div
          className="mt-12 max-w-2xl mx-auto border border-[#476932] bg-white p-8 text-center"
          data-testid="write-review-panel"
        >
          <h3 className="font-heading font-bold text-xl md:text-2xl text-[#242823]">
            Had work done by us?
          </h3>
          <p className="mt-3 font-body text-sm md:text-base text-[#242823]/80 leading-relaxed">
            Reviews are how most of our jobs find us. It takes a minute and it makes a
            real difference.
          </p>
          <a
            href={WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tlb-btn-primary tlb-btn-sheen mt-7"
            data-testid="write-review-cta"
          >
            Write a Google review
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Reviews;
