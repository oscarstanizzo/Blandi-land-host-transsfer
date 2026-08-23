import React from "react";

export const SectionHeader = ({ eyebrow, title, subtitle, align = "left", testid }) => {
  const alignClasses = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignClasses}`} data-testid={testid}>
      {eyebrow && (
        <div className="tlb-eyebrow mb-4">
          <span className="inline-block w-8 h-px bg-[#476932]" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-heading font-bold text-3xl md:text-5xl tracking-tight text-black leading-[1.05]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 font-body text-base md:text-lg text-black/70 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
