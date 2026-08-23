import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { LineReveal } from "./Reveal";

export const PageHero = ({ eyebrow, title, subtitle, image, testid }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);

  return (
    <section
      ref={ref}
      className="relative bg-[#1F2E16] text-white on-dark overflow-hidden tlb-grain"
      data-testid={testid || "page-hero"}
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={
          reduce
            ? { backgroundImage: `url(${image})` }
            : { backgroundImage: `url(${image})`, y: bgY, scale: bgScale }
        }
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(31,46,22,0.94) 0%, rgba(31,46,22,0.80) 45%, rgba(36,40,35,0.92) 100%)",
        }}
        aria-hidden="true"
      />
      <div className="relative tlb-container py-24 md:py-36 z-[2]">
        {eyebrow && (
          <motion.div
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#B3C97F] font-sub font-semibold mb-6"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block w-8 h-px bg-[#B3C97F]" />
            {eyebrow}
          </motion.div>
        )}
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02] max-w-4xl">
          <LineReveal lines={[title]} delay={0.08} />
        </h1>
        {subtitle && (
          <motion.p
            className="mt-7 font-body text-base md:text-lg max-w-2xl text-white/85 leading-relaxed"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
