import React from "react";

/**
 * Blandi Land logo. Two variants:
 *   variant="header"  → 300x171 lockup for the sticky nav (light ground)
 *   variant="footer"  → 440x299 full lockup with tagline
 *
 * The wordmark is #242823 and MUST sit on a light plate — never on
 * a dark green ground. The footer instance is wrapped in a white
 * plate at the call site (see Layout.jsx) to satisfy this rule.
 * Do not recolour or invert the logo.
 */
export const Logo = ({ variant = "header", className = "" }) => {
  if (variant === "footer") {
    return (
      <img
        src="/brand/blandi-land-full-440.png"
        width="220"
        height="150"
        alt="Blandi Land — Landscape Design & Maintenance"
        className={className}
        loading="lazy"
        decoding="async"
        data-testid="brand-logo-footer"
      />
    );
  }
  return (
    <img
      src="/brand/blandi-land-lockup-300.png"
      width="180"
      height="103"
      alt="Blandi Land"
      className={className}
      decoding="async"
      data-testid="brand-logo"
    />
  );
};

export default Logo;
