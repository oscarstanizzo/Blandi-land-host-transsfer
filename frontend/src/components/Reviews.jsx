import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Star, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

/**
 * REAL reviews only. Every entry here must be a review a real customer
 * actually left on Google, quoted verbatim (spelling included), with the name
 * shortened to first name + last initial. All are 5-star, as left.
 *
 * Do NOT write filler reviews to pad this out — not "example" ones, not
 * "temporary" ones, not "just for the layout" ones. Fabricated reviews on a
 * trades site are a misleading representation under the Competition Act
 * (s.74.01) and a Google policy violation that can suspend the Business
 * Profile and demote the whole domain in search.
 *
 * No schema.org Review / AggregateRating markup: these are a selection, and
 * Google does not allow self-serving review markup for a local business.
 *
 * `price` is the price tag the reviewer picked on Google, if any.
 */
const REVIEWS = [
  {
    name: "Mark S.",
    price: "Great price",
    quote:
      "Best landscaping company in the city, by far! Quote was competitive and the work was way beyond expectations. Noah showed up and completed the job ahead of schedule. He was highly communicative and answered all questions upfront and provided regular updates during the job. Super professional. Highly recommend Blandi Land!",
  },
  {
    name: "Sienna P.",
    price: "Great price",
    quote:
      "Noah blew me away. His attention to detail, charismatic demeanour, knowledge in his skill, and non-stop work ethic did NOT go unnoticed. I will only ever go to BlandiLand for future landscaping plans. 10/10 CHOOSE BLANDILAND!!",
  },
  {
    name: "Damian P.",
    price: "Great price",
    quote:
      "I had an amazing experience with Blandi Land Noah Blandi and his team did an absolutely incredible job, and I couldn’t be happier with the results. They were professional, hardworking, and paid great attention to every detail. Everything turned out even better than I expected! I highly recommend Blandi Landscaping to anyone looking for high-quality landscaping work. Thank you to Noah and the team for the amazing job!",
  },
  {
    name: "Ilson S.",
    quote:
      "I had Noah Blondie do fresh mulch Riverstone, and 10 cedars has attention to detail was impeccable. The job was done in two days. I would highly recommend transferring my outdoor living space",
  },
  {
    name: "Grayson D.",
    price: "Great price",
    quote:
      "Noah did an amazing job at my house cut my lawn and trimmed other bushes and gave me an amazing quote, aswell showed up on time and was very ready to book with.",
  },
  {
    name: "Kian M.",
    price: "Great price",
    quote:
      "Noah and his team are amazing! They were perfectly on time for lawn repair, and did a splendid job",
  },
  {
    name: "Larissa",
    quote: "Noah was a wonderful and respectful worker. He did a fantastic job!!",
  },
  {
    name: "Michael F.",
    quote:
      "I had Noah do work for me. He showed up on time with his crew. He did an amazing job. I would totally recommend.",
  },
  {
    name: "Nathaniel R.",
    price: "Great price",
    quote:
      "Mr. Blandi has been cutting my lawn all summer. He is supper professional and offers great services at a great price.",
  },
  {
    name: "James C.",
    price: "Reasonable price",
    quote:
      "Good service very quick and easy to set up. Phenomenal job by noah cleaned up my lawn very nice",
  },
  {
    name: "Luca T.",
    quote:
      "Very respectful and professional. Did a great job and would definitely recommend for others.",
  },
];

// Total on the Google Business Profile, per the owner. Update when it grows.
const GOOGLE_REVIEW_COUNT = 21;

// Google search for the business — the review panel opens from here.
// If the owner sends his Google Business Profile Place ID, swap this for
// https://search.google.com/local/writereview?placeid=<ID>, which drops the
// customer straight into the star-rating box with no searching.
const WRITE_REVIEW_URL =
  "https://www.google.com/search?q=Blandi+Land+landscaping+Toronto";

const Stars = ({ className = "w-4 h-4" }) => (
  <div className="flex gap-1 text-[#476932]" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((s) => (
      <Star key={s} className={`${className} fill-current`} />
    ))}
  </div>
);

function ReviewCard({ r, i }) {
  const quoteRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);

  // "Read more" only on reviews that are actually cut off.
  useLayoutEffect(() => {
    const q = quoteRef.current;
    if (!q || typeof ResizeObserver === "undefined") return;
    const check = () => {
      if (!open) setClamped(q.scrollHeight > q.clientHeight + 2);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(q);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(check);
    return () => ro.disconnect();
  }, [open]);

  const id = `review-quote-${i}`;
  return (
    <figure
      className="review-card flex-none snap-start m-0 bg-white border border-[#E2E4DD] px-5 py-5 sm:px-7 sm:py-6 flex flex-col"
      data-testid={`review-${i}`}
      role="group"
      aria-roledescription="review"
      aria-label={`Review ${i + 1} of ${REVIEWS.length}, by ${r.name}`}
    >
      <div className="flex items-center justify-between gap-3">
        <Stars />
        {r.price && (
          <span className="font-sub font-semibold text-xs leading-none text-[#476932] bg-[#EEF3E4] px-2.5 py-1.5 whitespace-nowrap">
            {r.price}
          </span>
        )}
      </div>
      <blockquote
        id={id}
        ref={quoteRef}
        className={`mt-4 mb-0 font-body text-base leading-relaxed text-[#242823] ${open ? "" : "line-clamp-6"}`}
      >
        “{r.quote}”
      </blockquote>
      {(clamped || open) && (
        <button
          type="button"
          className="self-start mt-2 py-1.5 min-h-[32px] font-sub font-semibold text-sm text-[#476932] underline underline-offset-[3px]"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <figcaption className="mt-auto pt-5 font-sub font-semibold text-[#242823]">
        <div className="pt-5 border-t border-[#E2E4DD]">
          {r.name}
          <span className="block font-body font-normal text-sm text-[#63685E]">Google review</span>
        </div>
      </figcaption>
    </figure>
  );
}

function ReviewRail() {
  const railRef = useRef(null);
  const drag = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const reduce = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const stepWidth = () => {
    const rail = railRef.current;
    const card = rail && rail.querySelector(".review-card");
    if (!card) return rail ? rail.clientWidth : 0;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 20;
    return card.getBoundingClientRect().width + gap;
  };

  const sync = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft < 4);
    setAtEnd(rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4);
  }, []);

  const go = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: dir * stepWidth(), behavior: reduce() ? "auto" : "smooth" });
  };

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    sync();
    rail.addEventListener("scroll", sync, { passive: true });
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(sync);
      ro.observe(rail);
    }

    // Drag with a mouse (touch and trackpads scroll natively).
    const onMove = (e) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 4 && !d.moved) {
        d.moved = true;
        rail.classList.add("is-drag");
      }
      rail.scrollLeft = d.left - dx;
    };
    const onUp = () => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      rail.classList.remove("is-drag");
      if (d.moved) {
        const w = stepWidth();
        rail.scrollTo({ left: Math.round(rail.scrollLeft / w) * w, behavior: reduce() ? "auto" : "smooth" });
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      rail.removeEventListener("scroll", sync);
      if (ro) ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [sync]);

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.target.closest("button,a")) return;
    drag.current = { x: e.clientX, left: railRef.current.scrollLeft, moved: false };
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const arrow =
    "hidden sm:flex absolute top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center bg-white border border-[#476932] text-[#476932] shadow-[0_10px_30px_-12px_rgba(31,46,22,0.5)] hover:bg-[#476932] hover:text-white disabled:opacity-0 disabled:pointer-events-none transition-opacity";

  return (
    <div className="relative" data-testid="reviews-rail-wrap">
      <button
        type="button"
        className={`${arrow} -left-2 lg:-left-6`}
        onClick={() => go(-1)}
        disabled={atStart}
        aria-label="Previous reviews"
        data-testid="reviews-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <div
        ref={railRef}
        className="reviews-rail flex gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory px-1 pt-1.5 pb-5"
        tabIndex={0}
        role="region"
        aria-label="Google reviews. Use the arrow keys or swipe to see more."
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        data-testid="reviews-rail"
      >
        {REVIEWS.map((r, i) => (
          <ReviewCard key={r.name} r={r} i={i} />
        ))}
      </div>
      <button
        type="button"
        className={`${arrow} -right-2 lg:-right-6`}
        onClick={() => go(1)}
        disabled={atEnd}
        aria-label="Next reviews"
        data-testid="reviews-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}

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

      <Reveal delay={0.08}>
        <div className="mt-10 mb-7 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2.5 font-sub text-base text-[#242823]">
          <Stars className="w-5 h-5" />
          <span>{GOOGLE_REVIEW_COUNT} Google reviews</span>
          <a
            href={WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#476932] border-b-2 border-[#476932]"
            data-testid="reviews-see-all"
          >
            See them all on Google
          </a>
        </div>
        <ReviewRail />
      </Reveal>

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
