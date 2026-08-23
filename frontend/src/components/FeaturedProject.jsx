import React, { useEffect, useRef, useState } from "react";
import { ResponsiveImage } from "./ResponsiveImage";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

/**
 * The owner's most notable project to date. Every caption below describes
 * only what is visible in the photo or clip supplied — no scope, no dates,
 * no budget, no client name. The clip is the yard as they found it.
 */
function BeforePan() {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (inView && videoRef.current) {
      const p = videoRef.current.play();
      if (p && p.catch) p.catch(() => {});
    }
  }, [inView]);

  return (
    <div ref={ref} className="relative bg-[#242823] overflow-hidden" data-testid="featured-video-wrap">
      {inView ? (
        <video
          ref={videoRef}
          className="w-full h-auto block"
          width="480"
          height="854"
          poster="/photos/featured-project-walkthrough-poster.jpg"
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label="Clip panning across the backyard before any work started"
          data-testid="featured-video"
        >
          <source src="/photos/featured-project-walkthrough.mp4" type="video/mp4" />
        </video>
      ) : (
        <img
          src="/photos/featured-project-walkthrough-poster.jpg"
          width="480"
          height="854"
          alt="Backyard before any work started: overgrown beds and groundcover under a weathered deck"
          className="w-full h-auto block"
        />
      )}
      <span className="absolute top-3 left-3 bg-white/95 text-[#242823] font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
        Before · clip
      </span>
    </div>
  );
}

const Caption = ({ label, children }) => (
  <figcaption className="mt-3 font-sub text-xs uppercase tracking-widest text-[#63685E]">
    <span className="text-[#476932] font-semibold">{label}</span>
    <span className="mx-2 opacity-40">/</span>
    <span className="normal-case tracking-normal font-body text-sm text-[#242823]/75">
      {children}
    </span>
  </figcaption>
);

export const FeaturedProject = () => (
  <section className="tlb-section bg-[#FCFCFA]" data-testid="featured-project-section">
    <div className="tlb-container">
      <Reveal>
        <SectionHeader
          eyebrow="Featured project"
          title="Our most notable project to date."
          subtitle="One backyard, start to finish. Overgrowth and groundcover stripped out, the beds re-cut and mulched, cedars planted in along the property line and the lawn brought back."
          testid="featured-project-header"
        />
      </Reveal>

      <div className="mt-14 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <Reveal className="lg:col-span-4" y={26}>
          <figure>
            <BeforePan />
            <Caption label="Before">
              A pan across the yard as we found it — groundcover through everything, beds gone.
            </Caption>
          </figure>
        </Reveal>

        <Reveal className="lg:col-span-4" delay={0.1} y={26}>
          <figure>
            <div className="tlb-frame relative">
              <ResponsiveImage
                name="featured-deck-before"
                alt="Backyard before the work: weeds and groundcover grown up through the beds beneath a weathered deck, a stack of cut logs against the tree"
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="w-full h-auto"
                testid="featured-deck-before-img"
              />
              <span className="absolute top-3 left-3 bg-white/95 text-[#242823] font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
                Before
              </span>
            </div>
            <Caption label="Before">
              The bed under the deck, buried. Nothing had an edge left.
            </Caption>
          </figure>
        </Reveal>

        <Reveal className="lg:col-span-4" delay={0.2} y={26}>
          <figure>
            <div className="tlb-frame relative">
              <ResponsiveImage
                name="featured-tree-bed-during"
                alt="Mid-job: the bed around the spruce cleared back to bare soil, clippings on the ground and the timber retaining wall exposed"
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="w-full h-auto"
                testid="featured-tree-bed-during-img"
              />
              <span className="absolute top-3 left-3 bg-[#476932] text-white font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
                During
              </span>
            </div>
            <Caption label="During">
              Cleared back to bare soil around the spruce before the mulch went on.
            </Caption>
          </figure>
        </Reveal>
      </div>

      <div className="mt-8 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <Reveal className="lg:col-span-8" y={26}>
          <figure>
            <div className="tlb-frame relative">
              <ResponsiveImage
                name="featured-deck-after"
                alt="The finished backyard: black mulch beds cut in a clean curve around new plantings, stone steps re-set and the lawn restored"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="w-full h-auto"
                testid="featured-deck-after-img"
              />
              <span className="absolute top-3 left-3 bg-[#476932] text-white font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
                After
              </span>
              <span className="tlb-spotlight" aria-hidden="true" />
            </div>
            <Caption label="After">
              Same yard, same angle. Beds re-cut and mulched, steps cleared, lawn back.
            </Caption>
          </figure>
        </Reveal>

        <Reveal className="lg:col-span-4" delay={0.12} y={26}>
          <figure>
            <div className="tlb-frame relative">
              <ResponsiveImage
                name="featured-cedar-hedge-after"
                alt="Row of cedars planted along the property line in a fresh black mulch strip, edged clean against the lawn"
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="w-full h-auto"
                testid="featured-cedar-hedge-after-img"
              />
              <span className="absolute top-3 left-3 bg-[#476932] text-white font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
                After
              </span>
            </div>
            <Caption label="After">
              Cedars in along the line, mulch strip edged against the lawn.
            </Caption>
          </figure>
        </Reveal>
      </div>
    </div>
  </section>
);

export default FeaturedProject;
