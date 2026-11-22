/**
 * Projects section data configurations.
 * Contains portfolio projects metadata and list of filter categories.
 */

/**
 * Project categories: what the project *is*, from a visitor's point of view (the stack is in `tags`).
 * Shown as the card badge, the case study "Type" row and the /projects filter, which only lists
 * categories that actually have projects, so the unused ones here never appear.
 */
export type ProjectCategory =
  | "Web App"
  | "Business System"
  | "API & Backend"
  | "DevOps & Cloud";

export interface ProjectImage {
  src: string;
  /** Short caption under the image; also used as alt text. */
  caption?: string;
}

export interface Project {
  /** URL segment for the case study page: /projects/<slug> */
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoLink: string;
  codeLink: string;
  featured: boolean;
  category: ProjectCategory;
  /** Optional longer write-up shown on the case study page. */
  summary?: string;
  /**
   * Numbered highlights on the case study page (01, 02, 03…).
   * A plain string is shown as-is; { title, text } adds a short heading.
   */
  highlights?: (string | { title: string; text: string })[];
  /** Case study side panel — each row only appears when it is filled in. */
  year?: string;
  role?: string;
  status?: string;
  /**
   * Work that cannot be linked (company system, client under NDA).
   * Shows a badge on the card and the case study so missing links read as intentional.
   */
  access?: "Internal" | "Under NDA";
  /** Extra screenshots on the case study page (16:10 works best). */
  gallery?: ProjectImage[];
  /** System / architecture diagram, shown full width on its own (SVG or PNG/WebP). */
  diagram?: ProjectImage;
  /** Fill in to turn the case study page into a story: each field renders its own section. */
  story?: {
    problem?: string;
    approach?: string;
    decisions?: string[];
    outcome?: string;
  };
}

export const projects: Project[] = [
  {
    slug: "stride",
    title: "Stride - Sneaker Store",
    description:
      "A sneaker storefront you can shop end to end: filters, quick view, compare, checkout and live order tracking, with prices in USD or THB.",
    image: "/assets/screenshots/stride-preview.webp",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Vitest",
    ],
    demoLink: "https://stride.windyoncloud.me",
    codeLink: "https://github.com/windme2/stride",
    featured: true,
    category: "Web App",
    year: "2026",
    role: "Design & development",
    status: "Live demo",
    summary:
      "A demo storefront for a sneaker shop in Bangkok, built to feel like the real thing: 55 styles across seven categories, a bag that remembers you, a checkout that takes a sign-in or a guest, and an order you can watch move from placed to delivered. Everything lives in the browser and no payment is ever taken.",
    highlights: [
      {
        title: "Shop, compare, check out",
        text: "Filters for category, brand, price and size kept in the URL, quick view, a compare page for up to three pairs, promo codes and a guest or signed-in checkout.",
      },
      {
        title: "Rolling prices",
        text: "Switching between USD and THB rolls every price on the page digit by digit, done in plain CSS so hundreds of digits never stall the main thread.",
      },
      {
        title: "Order tracking",
        text: "A five-step timeline from placed to delivered, squeezed into about three minutes so you can watch an order move.",
      },
      {
        title: "Built to swap in a backend",
        text: "Bag, wishlist, orders and reviews sit in a small store read through useSyncExternalStore; wiring a real API means replacing the action bodies only.",
      },
    ],
    gallery: [
      { src: "/assets/screenshots/stride-catalog.webp", caption: "Catalog with filters" },
      { src: "/assets/screenshots/stride-quick-view.webp", caption: "Quick view with sizes and add to bag" },
      { src: "/assets/screenshots/stride-compare.webp", caption: "Three high-tops compared side by side" },
      { src: "/assets/screenshots/stride-tracking.webp", caption: "Order timeline at the Shipped step" },
    ],
  },
  {
    slug: "hikari",
    title: "Hikari - Curtain & Blind Studio",
    description:
      "A curtain and blind studio site with a Light Studio simulator: try fabrics in a room and see how much daylight each one lets through.",
    image: "/assets/screenshots/hikari-preview.webp",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Lenis",
    ],
    demoLink: "https://hikari.windyoncloud.me",
    codeLink: "https://github.com/windme2/hikari",
    featured: true,
    category: "Web App",
    year: "2026",
    role: "Design & development",
    status: "Live demo",
    summary:
      "A demo site for a made-to-measure curtain and blind studio in Bangkok, built around light. You can browse the catalog, try fabrics in a room and watch the daylight change, step through rooms the studio has dressed, and book a free home visit.",
    highlights: [
      {
        title: "Light Studio",
        text: "Pick a fabric from sheer voile to blackout, draw the curtains and switch between morning, noon and evening; the room eases to a live light reading.",
      },
      {
        title: "Rooms we've dressed",
        text: "Markers are placed in photo space and recalculated under object-fit: cover, so each dot stays on the curtain on any screen.",
      },
      {
        title: "Fabric to booking hand-off",
        text: "The chosen fabric travels from Light Studio to the booking form as a removable chip, through a small window event instead of shared state.",
      },
      {
        title: "Motion with care",
        text: "Lenis smooth scrolling, a header that morphs from capsule to bar, and a full reduced-motion path that turns off blur, marquees and counters.",
      },
    ],
    gallery: [
      { src: "/assets/screenshots/hikari-light-studio.webp", caption: "Light Studio with fabric picker and light reading" },
      { src: "/assets/screenshots/hikari-rooms.webp", caption: "Room viewer with a marker on the curtain" },
      { src: "/assets/screenshots/hikari-catalog.webp", caption: "Curtain and blind catalog" },
      { src: "/assets/screenshots/hikari-booking.webp", caption: "Home visit steps beside the request form" },
    ],
  },
  {
    slug: "okaeri",
    title: "Okaeri - Travel Booking",
    description:
      "A travel booking site you can click through from search to boarding pass: flights, hotels, cars, experiences and day-by-day packages.",
    image: "/assets/screenshots/okaeri-preview.webp",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Lucide React",
    ],
    demoLink: "https://okaeri.windyoncloud.me",
    codeLink: "https://github.com/windme2/okaeri",
    featured: true,
    category: "Web App",
    year: "2026",
    role: "Design & development",
    status: "Live demo",
    summary:
      "A demo travel site: search flights, hotels, cars and experiences, open a package to read the trip day by day, save the ones you like and book one to get a boarding pass at the end. Every price is generated, so the site works with no backend.",
    highlights: [
      {
        title: "Search on four tabs",
        text: "City autocomplete, a range date picker and sortable results for flights, hotels, cars and experiences.",
      },
      {
        title: "Deals that make sense",
        text: "Results are seeded by the search itself; flight prices and times come from the great-circle distance between the two cities.",
      },
      {
        title: "Boarding pass",
        text: "Booking ends with a boarding pass (route, seat, gate, barcode and reference) that downloads as a PNG.",
      },
      {
        title: "Remembered preferences",
        text: "Wishlist and USD / THB currency persist between visits without a hydration mismatch; baht totals always add up after rounding.",
      },
    ],
    gallery: [
      { src: "/assets/screenshots/okaeri-search.webp", caption: "Flight search results" },
      { src: "/assets/screenshots/okaeri-package.webp", caption: "Package day-by-day panel" },
      { src: "/assets/screenshots/okaeri-boarding-pass.webp", caption: "Boarding pass after booking" },
      { src: "/assets/screenshots/okaeri-destinations.webp", caption: "Destinations" },
    ],
  },
];

// Filter pills: "All" plus every category that has at least one project
export const categories: string[] = [
  "All",
  ...Array.from(new Set(projects.map((project) => project.category))),
];

/**
 * Drafts kept off the site (no page, not in /projects or the sitemap).
 * Move an entry into `projects` once it is real.
 */
export const draftProjects: Project[] = [
  // ───────── MOCK projects (placeholders to preview the layout; replace with real work) ─────────
  // Landing pages live in src/data/landing.ts (shown as a carousel, not here).
  {
    slug: "stockflow",
    title: "StockFlow - Inventory Control System",
    description:
      "Internal inventory system with live stock levels, low-stock alerts and purchase orders for a distribution warehouse.",
    image: "/assets/screenshots/stockflow-preview.webp",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Tailwind CSS"],
    demoLink: "",
    codeLink: "",
    featured: true,
    category: "Business System",
    summary:
      "MOCK: an internal system that replaces spreadsheet stock counts with live levels, alerts and purchase orders. Replace this text with the real project.",
    highlights: [
      { title: "Live stock levels", text: "MOCK: every SKU shows its current quantity, updated as goods move." },
      { title: "Low-stock alerts", text: "MOCK: items below their reorder point are flagged before they run out." },
      { title: "Purchase orders", text: "MOCK: create, approve and receive orders without leaving the system." },
    ],
    year: "2025",
    role: "Full-stack developer",
    status: "MOCK",
    diagram: { src: "/assets/diagrams/stockflow-architecture.svg", caption: "MOCK: request flow from the web app to the database" },
    gallery: [
      { src: "/assets/screenshots/stockflow-preview.webp", caption: "MOCK: stock overview" },
      { src: "/assets/screenshots/routeline-preview.webp", caption: "MOCK: purchase order screen" },
      { src: "/assets/screenshots/okaeri-preview.webp", caption: "MOCK: low-stock alerts" },
    ],
  },
  {
    slug: "routeline",
    title: "RouteLine - Delivery Dashboard",
    description:
      "Live dashboard tracking drivers, routes and on-time delivery for a last-mile logistics team.",
    image: "/assets/screenshots/routeline-preview.webp",
    tags: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL"],
    demoLink: "",
    codeLink: "",
    featured: false,
    category: "Business System",
    access: "Internal",
    summary:
      "MOCK: a dashboard that shows deliveries, routes and driver status in one place. Replace this text with the real project.",
    highlights: ["Route map with driver positions", "On-time delivery metrics", "Daily volume overview"],
  },
];
