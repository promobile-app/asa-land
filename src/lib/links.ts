/** The address the footer shows under "Talk to the team". */
export const supportEmail = "support@promobile.app";

/**
 * Every outbound destination in one place. Swap these once the real
 * wait-list backend is decided; nothing else changes.
 */
export const links = {
  /** Our own form. Set the variable to send people to Cal.com or Calendly. */
  bookDemo: process.env.NEXT_PUBLIC_DEMO_URL || "/book-a-demo",
  /** Live demo account — the FAQ leans on this, so it wants a real URL. */
  demoAccount: process.env.NEXT_PUBLIC_DEMO_ACCOUNT_URL ?? "#demo",
  /** Sign-in page of the platform. Override it to point a preview at staging. */
  logIn: process.env.NEXT_PUBLIC_LOGIN_URL || "https://ads.promobile.app/login",

  // pages of this app; the rest of the documents are listed on the page itself
  pricing: "/pricing",
  blog: "/blog",
  compare: "/vs",
  /** One comparison, by the competitor's slug. */
  versus: (slug: string) => `/vs/${slug}`,
  privacy: "/legal/privacy",
  terms: "/legal/terms",
  refunds: "/legal/refunds",
  cookies: "/legal/cookies",
  dpa: "/legal/dpa",
  sla: "/legal/sla",

  email: "mailto:hello@promobile.app",
  support: `mailto:${supportEmail}`,
  careers: "https://www.linkedin.com/company/promobile-app/jobs/",
  linkedin: "https://www.linkedin.com/company/promobile-app/",
  instagram: "https://www.instagram.com/promobile_app/",
  facebook: "https://www.facebook.com/people/Promobile/61586759322881/",
} as const;

/**
 * What "Copy connection prompt" puts on the clipboard. The design marks this
 * address as a placeholder, so it has to be confirmed before launch.
 */
export const mcpUrl = process.env.NEXT_PUBLIC_MCP_URL ?? "https://mcp.promobile.app/mcp";

/** Product capture for the hero. Unset -> the coded walkthrough plays instead. */
export const heroLoop = {
  mp4: process.env.NEXT_PUBLIC_HERO_LOOP_MP4 ?? null,
  webm: process.env.NEXT_PUBLIC_HERO_LOOP_WEBM ?? null,
  poster: process.env.NEXT_PUBLIC_HERO_LOOP_POSTER ?? null,
} as const;
