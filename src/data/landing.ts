/**
 * Landing pages — shown as an auto-scrolling strip under Selected works.
 * They link straight to the live site (no case study page).
 *
 * image: a 16:10 screenshot in public/assets/screenshots (webp, ~1600px wide).
 * link:  the live demo — each landing page is its own Vercel project on a
 *        subdomain, e.g. "https://roast.windyoncloud.me".
 *   Leave "" to show the card without a link.
 */
export interface LandingPage {
  title: string;
  /** One short line: who it is for / what it sells. */
  kind: string;
  image: string;
  link: string;
}

// Empty = strip hidden.
export const landingPages: LandingPage[] = [];
