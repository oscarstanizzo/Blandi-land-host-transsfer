import React from "react";
import { Star } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

/**
 * REAL reviews only. Every entry here must be a review a real customer
 * actually left, quoted verbatim, with the name they left it under.
 *
 * Do NOT write filler reviews to pad this out — not "example" ones, not
 * "temporary" ones. Fabricated reviews on a trades site are illegal
 * misrepresentation in Ontario (Competition Act, s.74.01) and a Google
 * policy violation that can demote the whole domain in search.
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

export const Reviews = () => {
  if (REVIEWS.length === 0) return null;
  const single = REVIEWS.length === 1;
  return (
    <section className="tlb-section bg-[#F1F2ED]" data-testid="reviews-section">
      <div className="tlb-container">
        <Reveal>
          <SectionHeader
            eyebrow="Reviews"
            title="What our customers say."
            align="center"
          />
        </Reveal>
        <div
          className={`mt-14 grid gap-6 ${
            single ? "max-w-2xl mx-auto" : "md:grid-cols-3"
          }`}
        >
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name + i} delay={i * 0.08}>
              <figure className="bg-white border border-[#E2E4DD] p-9 h-full" data-testid={`review-${i}`}>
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
      </div>
    </section>
  );
};

export default Reviews;
