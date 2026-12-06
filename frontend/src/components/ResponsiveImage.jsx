import React from "react";

// Real pixel widths from images/manifest.json (long-edge target -> real width).
// Portrait photos have width < target; landscape have width === target.
const REAL_WIDTHS = {
  "hero-front-yard-armour-stone":    { 600: 476, 1000: 794, 1400: 1111, 2000: 1588 },
  "backyard-transformation-before":  { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "backyard-transformation-after":   { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "river-rock-backyard-patio":       { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "mulch-backyard-japanese-maple":   { 600: 546, 1000: 910, 1400: 1273, 2000: 1819 },
  "mulch-ring-fabric-during":        { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "mulch-ring-mature-pine-after":    { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "new-planting-timber-edge":        { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "cedar-hedge-stained-fence":       { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "featured-tree-bed-during":        { 600: 448, 1000: 746, 1400: 1044, 2000: 1125 },
  "featured-deck-before":            { 600: 448, 1000: 746, 1400: 1044, 2000: 1125 },
  "featured-deck-after":             { 600: 600, 1000: 1000, 1400: 1125, 2000: 1125 },
  "featured-cedar-hedge-after":      { 600: 450, 1000: 750, 1400: 1050, 2000: 1170 },
  "river-rock-shed-tree":            { 600: 571, 1000: 951, 1400: 1332, 2000: 1902 },
  "mulch-bed-spruce-timber-wall":    { 600: 450, 1000: 750, 1400: 1050, 2000: 1500 },
  "mulch-bed-picket-fence":          { 600: 450, 1000: 750, 1400: 1050, 2000: 1500 },
  "foundation-bed-before":           { 600: 450, 1000: 750, 1400: 1050, 2000: 1500 },
  "foundation-bed-after":            { 600: 450, 1000: 750, 1400: 1050, 2000: 1500 },
  "foundation-bed-hydrangeas":       { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "cedars-rock-strip-fence-line":    { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "front-bed-hydrangeas-street":     { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "front-beds-hostas-river-rock":    { 600: 600, 1000: 1000, 1400: 1400, 2000: 2000 },
  "noah-loaded-bin":                 { 600: 450, 1000: 750, 1400: 1050, 2000: 1500 },
  "cedars-rock-strip-hostas":        { 600: 600, 1000: 1000, 1400: 1119, 2000: 1119 },
  "hardscape-patio-finished":        { 600: 600, 1000: 1000, 1400: 1122, 2000: 1122 },
  "hardscape-patio-wide":            { 600: 600, 1000: 1000, 1400: 1122, 2000: 1122 },
};

const REAL_HEIGHTS = {
  "hero-front-yard-armour-stone":    2000,
  "backyard-transformation-before":  1500,
  "backyard-transformation-after":   1500,
  "river-rock-backyard-patio":       1994,
  "mulch-backyard-japanese-maple":   2000,
  "mulch-ring-fabric-during":        1832,
  "mulch-ring-mature-pine-after":    1796,
  "new-planting-timber-edge":        1861,
  "cedar-hedge-stained-fence":       1490,
  "featured-tree-bed-during":        1508,
  "featured-deck-before":            1508,
  "featured-deck-after":             854,
  "featured-cedar-hedge-after":      1560,
  "river-rock-shed-tree":            2000,
  "mulch-bed-spruce-timber-wall":    2000,
  "mulch-bed-picket-fence":          2000,
  "foundation-bed-before":           2000,
  "foundation-bed-after":            2000,
  "foundation-bed-hydrangeas":       1479,
  "cedars-rock-strip-fence-line":    765,
  "front-bed-hydrangeas-street":     1641,
  "front-beds-hostas-river-rock":    1096,
  "noah-loaded-bin":                 2000,
  "cedars-rock-strip-hostas":        848,
  "hardscape-patio-finished":        1402,
  "hardscape-patio-wide":            1402,
};

/**
 * Renders a responsive <img> from our /photos/ directory.
 * Uses REAL pixel widths in the `w` descriptors so the browser doesn't
 * over-fetch: the "2000" variant of the portrait hero is actually 1588w.
 */
export function ResponsiveImage({
  name,
  alt,
  sizes = "100vw",
  className = "",
  priority = false,
  aspectClass = "",
  onLoad,
  testid,
}) {
  const widths = REAL_WIDTHS[name];
  if (!widths) {
    return null;
  }
  const srcset = [600, 1000, 1400, 2000]
    .map((t) => `/photos/${name}-${t}.jpg ${widths[t]}w`)
    .join(", ");
  return (
    <img
      src={`/photos/${name}-1000.jpg`}
      srcSet={srcset}
      sizes={sizes}
      width={widths[2000]}
      height={REAL_HEIGHTS[name]}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={className}
      onLoad={onLoad}
      data-testid={testid}
    />
  );
}

export default ResponsiveImage;
