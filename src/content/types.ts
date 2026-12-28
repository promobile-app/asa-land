export type Tone = "brand" | "purple" | "ok" | "sky" | "warn";
export type Dir = "up" | "down";
export type RowTone = "on" | "pause" | "rule";

/** A block of copy with a picture next to it; `alt` describes the picture. */
export type Pictured = { title: string; body: string; alt: string };

export type Content = {
  meta: { title: string; description: string; ogAlt: string };

  nav: {
    home: string;
    mainLabel: string;
    dockLabel: string;
    pricing: string;
    blog: string;
    compare: string;
    logIn: string;
    bookDemo: string;
    languageGroup: string;
    themeToLight: string;
    themeToDark: string;
  };

  hero: {
    /** `\n` is the line break of the desktop layout. */
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
    loopAlt: string;
    loopCaption: string;
  };

  /** Two logo strips: integrations under the hero, press lower down. */
  stack: { label: string; aria: string };
  press: { label: string; aria: string };

  funnel: { title: string; listLabel: string; items: Pictured[] };
  safe: { title: string; items: Pictured[] };
  steps: { title: string; items: (Pictured & { label: string })[] };
  bento: { title: string; items: Pictured[] };

  mcp: {
    title: string;
    lede: string;
    facts: string[];
    worksWith: string;
    tabsLabel: string;
    copy: string;
    copied: string;
    scenarios: {
      tab: string;
      text: string;
      /** Typed into the chat, then answered with the card below. */
      prompt: string;
      label: string;
      title: string;
      detail: string;
      confirm: string;
      /** `null` when there is nothing to confirm, so one button is enough. */
      cancel: string | null;
    }[];
  };

  team: {
    title: string;
    lede: string;
    pointsLabel: string;
    points: string[];
    dialogAlt: string;
    /** Client, team, client, team. */
    dialog: string[];
  };

  proof: {
    eyebrow: string;
    title: string;
    keyword: string;
    range: string;
    placement: string;
    legendPaid: string;
    legendRank: string;
    axisInstalls: string;
    axisRank: string;
    launched: string;
    ruleFired: string;
    footA: string;
    footB: string;
    tipPaid: string;
    tipRank: string;
    chartAria: string;
  };

  trusted: { label: string; parked: string };

  dataset: {
    eyebrow: string;
    title: string;
    funnel: string[];
    per: string;
    sources: {
      kind: string;
      tone: Tone;
      title: string;
      claim: string;
      groups: { label: string | null; items: string[] }[];
    }[];
    node: { title: string; sub: string };
  };

  why: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };

  box: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string; wide: boolean }[];
  };

  pricing: {
    eyebrow: string;
    title: string;
    amount: number;
    per: string;
    plusPre: string;
    plusStrong: string;
    plusPost: string;
    annual: string;
    facts: { title: string; body: string }[];
    meta: { label: string; value: string }[];
    cta: string;
  };

  faq: {
    title: string;
    items: { q: string; a: string }[];
  };

  cta: {
    /** `\n` is the line break of the phone layout. */
    title: string;
    lede: string;
    pricing: string;
    primary: string;
    secondary: string;
  };

  waitlist: {
    title: string;
    lede: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    done: string;
    errorEmail: string;
    errorGeneric: string;
    close: string;
  };

  /** The 404 page. */
  notFound: { title: string; lede: string; back: string };

  demo: {
    meta: { title: string; description: string };
    title: string;
    lede: string;
    /** Describes the picture next to the form. */
    previewAlt: string;
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    company: { label: string; placeholder: string };
    role: { label: string; placeholder: string; options: string[] };
    category: { label: string; placeholder: string; options: string[] };
    /** Starts on its first option, so it has no placeholder. */
    spend: { label: string; options: string[] };
    /** Runs into the link to the policy. */
    consent: string;
    privacy: string;
    submit: string;
    submitting: string;
    errorRequired: string;
    errorEmail: string;
    errorGeneric: string;
    sentTitle: string;
    sentBody: string;
    close: string;
  };

  /** The page around the documents; the documents are in content/legal. */
  legal: {
    title: string;
    listLabel: string;
  };

  /** The cookie banner and its preferences, worded as in AppInstalls. */
  cookies: {
    title: string;
    description: string;
    acceptAll: string;
    rejectAll: string;
    manage: string;
    preferences: string;
    save: string;
    close: string;
    necessary: { title: string; description: string };
    analytics: { title: string; description: string };
  };

  footer: {
    /** Heading over the support address in the brand column. */
    support: string;
    company: string;
    pricing: string;
    blog: string;
    careers: string;
    compare: string;
    legal: string;
    privacy: string;
    terms: string;
    refunds: string;
    cookies: string;
    dpa: string;
    sla: string;
    cookieSettings: string;
    builtBy: string;
    rights: string;
  };

  /** Copy for the rebuilt dashboard that stands in for the video loop. */
  mock: {
    nav: string[];
    activeNav: string;
    chips: string[];
    launch: string;
    kpis: { label: string; value: string; delta: string; dir: Dir }[];
    chartTitle: string;
    chartTag: string;
    activityTitle: string;
    activityTag: string;
    /** `**bold**` is the only markup honoured here. */
    activity: { tone: Tone; text: string; meta: string }[];
    tableHead: string[];
    rows: {
      kw: string;
      rank: string;
      vol: string;
      spend: string;
      inst: string;
      cpa: string;
      status: string;
      tone: RowTone;
    }[];
  };
};
