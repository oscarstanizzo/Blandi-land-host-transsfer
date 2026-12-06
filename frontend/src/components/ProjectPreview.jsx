import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ResponsiveImage } from "./ResponsiveImage";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { HardscapeVideo, HARDSCAPE_REEL } from "./HardscapeVideo";

const Caption = ({ label, children }) => (
  <figcaption className="mt-3 font-sub text-xs uppercase tracking-widest text-[#63685E]">
    <span className="text-[#476932] font-semibold">{label}</span>
    <span className="mx-2 opacity-40">/</span>
    <span className="normal-case tracking-normal font-body text-sm text-[#242823]/75">
      {children}
    </span>
  </figcaption>
);

const PHOTOS = [
  {
    name: "hardscape-patio-finished",
    alt: "Finished patio of large grey slabs, edged in river rock along a stained wood fence",
    caption: "Slab patio finished, edged in river rock.",
  },
  {
    name: "hardscape-patio-wide",
    alt: "Wider view of the new slab patio in the corner of the yard, river rock border, lawn and maple tree behind",
    caption: "Same patio from across the yard.",
  },
];

/** Current jobs as they happen. Sits under the featured project on Home. */
export const ProjectPreview = () => (
  <section className="tlb-section bg-[#F1F2ED]" data-testid="project-preview-section">
    <div className="tlb-container">
      <Reveal>
        <SectionHeader
          eyebrow="Project preview"
          title="What we’re working on now."
          subtitle="A look at current jobs as they happen, starting with our first hardscape project: a corner of the yard marked out, dug, compacted and finished in stone slabs."
          testid="project-preview-header"
        />
      </Reveal>

      <div className="mt-14 grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 items-start">
        <Reveal className="col-span-2 lg:col-span-1 w-full max-w-[420px] mx-auto lg:max-w-none" y={26}>
          <figure>
            <HardscapeVideo testid="preview-video" />
            <Caption label="Hardscaping">
              First hardscape project, start to finish.{" "}
              <a
                href={HARDSCAPE_REEL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#476932] font-semibold underline underline-offset-2"
              >
                Also on Instagram
              </a>
            </Caption>
          </figure>
        </Reveal>

        {PHOTOS.map((p, i) => (
          <Reveal key={p.name} delay={0.1 * (i + 1)} y={26}>
            <figure>
              <div className="tlb-frame relative aspect-[9/16] overflow-hidden">
                <ResponsiveImage
                  name={p.name}
                  alt={p.alt}
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="w-full h-full object-cover"
                  testid={`preview-photo-${i}`}
                />
                <span className="absolute top-3 left-3 bg-[#476932] text-white font-sub text-xs font-semibold uppercase tracking-widest px-2 py-1">
                  After
                </span>
              </div>
              <Caption label="Hardscaping">{p.caption}</Caption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-10">
          <Link
            to="/gallery#hardscaping"
            className="tlb-link text-[#476932] inline-flex items-center gap-2 border-b-2 border-[#476932] pb-1"
            data-testid="project-preview-gallery-link"
          >
            See hardscaping in the gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);

export default ProjectPreview;
