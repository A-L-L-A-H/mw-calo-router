/**
 * Calo brand vectors.
 *
 * First-party Calo geometry — drawn for this project. The master artwork
 * lives in mw-design under packages/assets/brand/source/calo-master.svg and
 * packages/assets/brand/source/calo-wordmark-master.svg; this is the React
 * copy of that geometry.
 *
 * The mark is a "calo" ticket stub: a clipped-corner tag with a punched hole
 * and a route line running through it.
 */

/** The Calo symbol: a torn ticket with a punch hole and a route line. */
export const CALO_MARK_PATH =
  "M34 26H214L226 38V86M226 170V218L214 230H34L22 218V170M22 86V38Z" +
  "M226 96V136" +
  "M58 186L104 140L140 176L198 104";

/** The Calo wordmark, drawn as outlines so it inherits the text colour. */
export const CALO_WORDMARK_PATH =
  "M92 18H26V102H92V80H50V40H92Z" +
  "M118 102L152 18H186L220 102H194L186 76H152L144 102H118ZM160 56H178L169 34H160Z" +
  "M248 18H272V80H332V102H248Z" +
  "M360 18H426V102H360ZM384 40V80H402V40H384Z";

export const CALO_WORDMARK_VIEWBOX = "0 0 520 120";
