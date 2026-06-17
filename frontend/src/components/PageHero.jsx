import React from "react";

export const PageHero = ({ eyebrow, title, subtitle, image, testid }) => {
  return (
    <section
      className="relative bg-[#000] text-white overflow-hidden"
      data-testid={testid || "page-hero"}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="relative tlb-container py-24 md:py-36">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#81C784] font-sub font-semibold mb-5">
            <span className="inline-block w-8 h-px bg-[#81C784]" />
            {eyebrow}
          </div>
        )}
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl tracking-tight leading-[1.05] max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 font-body text-base md:text-lg max-w-2xl text-white/85 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
