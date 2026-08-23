// Single source of truth for how customers reach Blandi Land.
// There is no website contact form on purpose — quote requests go out from
// the customer's own mail app, so nothing depends on server-side email.

export const EMAIL = "blandilandscaping@gmail.com";
export const PHONE_DISPLAY = "(437) 922-8301";
export const PHONE_HREF = "tel:+14379228301";
export const INSTAGRAM = "https://www.instagram.com/blandi_land";

// Pre-filled quote request. Keep this string identical to the href used by the
// hero button in public/index.html, or the static shell and the React hero
// will disagree.
export const QUOTE_MAILTO =
  "mailto:blandilandscaping@gmail.com?subject=Quote%20request%20%E2%80%94%20Blandi%20Land&body=Hi%20Blandi%20Land%2C%0A%0AI%27d%20like%20a%20quote.%0A%0AName%3A%0AAddress%20or%20area%3A%0APhone%3A%0AWhat%20the%20yard%20needs%3A%0AWhen%20you%27d%20like%20it%20done%3A%0A%0A%28Photos%20of%20the%20space%20help%20a%20lot%20%E2%80%94%20feel%20free%20to%20attach%20a%20few.%29%0A%0AThanks%21%0A";
