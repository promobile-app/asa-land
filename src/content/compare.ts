/**
 * The comparison pages, /vs and /vs/<slug>, in English like the legal texts.
 * `[label](href)` links are honoured in the answers; `#trial` opens the wait list.
 *
 * Competitor figures are the ones each vendor publishes; CHECKED is the day they
 * were last read. What is said about our own price and trial repeats /pricing
 * and the design, so change them together.
 */
import type { Cell } from "./pricing";

/** The feature, Promobile, then the competitor's two plans. */
export type CompareRow = [feature: string, ours: Cell, first: Cell, second: Cell];

export type ComparePage = {
  slug: string;
  /** The card on /vs: the company, and the product of theirs that is compared. */
  name: string;
  product: string;
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string };
  table: {
    /** Also the last breadcrumb. */
    title: string;
    /** The competitor's two plans. */
    columns: [string, string];
    groups: { title: string; rows: CompareRow[] }[];
    note: string;
    /** The design sets this table smaller at 1280 and lower on the phone. */
    compact?: boolean;
  };
  price: {
    columns: [string, string];
    /** The competitor's half of `compare.price.rows`, row by row. */
    rows: [string, string][];
  };
  /** The last question: running both tools side by side. */
  both: { q: string; a: string };
  /** This page's own words above the prices, in place of `compare.price.lede`. */
  priceLede?: string;
};

const CHECKED = "15 December 2026";

/** Shown muted: the vendor says nothing about it. */
export const notPublished = "Not published";

const np = notPublished;
const onboarding = "Kickoff call; rule migration and team training on Enterprise";
const support = "Email; shared Slack channel and SLA on Enterprise";
const refresh = "Every 6 hours, campaigns live";
const history = "90 days daily + 30 days hourly";
const monthly = "$149/mo + 2% of spend";
const annual = "$1,490/yr + 2% of spend";
const trial = "30 days";

const bothAnswer =
  "Yes, while you evaluate. Your campaigns stay in your Apple Ads account. Keep automations on in one tool only, so one system changes your bids.";

/** What every comparison shares: the copy around the two tables. */
export const compare = {
  index: {
    meta: {
      title: "Promobile vs other Apple Ads tools — Promobile",
      description:
        "Promobile compared with Asapty, SplitMetrics Acquire, AppTweak Campaign Manager and MobileAction CMP: automation, bidding, revenue cohorts, service and price.",
    },
    title: "Promobile vs other Apple Ads tools",
    lede: "Optimize Apple Ads for ROAS with revenue tracked down to each keyword",
    card: "Promobile vs",
  },
  breadcrumbLabel: "Breadcrumb",
  crumb: "Compare",
  bookDemo: "Book a demo",
  migrateNow: "Migrate now",
  hero: {
    lede: "Optimize Apple Ads for ROAS with revenue tracked down to each keyword",
    note: "Apply for early access: a limited number of teams get up to 90 days free",
  },
  different: {
    title: "What makes Promobile different",
    /** In the order of the pictures in DifferentArt.tsx. */
    items: [
      {
        title: "Cohorts to D370",
        body: "A full year of revenue per install cohort with refunds subtracted.",
      },
      {
        title: "Every feature on one plan",
        body: "CPP tests, Ramp-Up campaign scaling, competitor data and App Insights for ASO come on the same plan as rules and bulk edits, at any spend.",
      },
      {
        title: "Our team at your side",
        body: "A dedicated account manager and a kickoff call to set up rules and integrations. On Enterprise, we can also assign a specialist to run your campaigns.",
      },
    ],
  },
  table: {
    feature: "Feature",
    ours: "Promobile Core",
    price: monthly,
    yes: "Yes",
    no: "No",
    /** The phone shows one plan of the competitor at a time. */
    switchLabel: "Plan to compare with",
  },
  team: {
    title: "What Promobile does for your team",
    listLabel: "What Promobile does for your team",
    /** In the order of the pictures in TeamScenes.tsx. */
    items: [
      {
        title: "Hand off routine bid and budget changes",
        body: "Rules work within the limits you set: floor and ceiling, daily cap and cooldown. Every action is logged.",
        alt: "Bid automation: three rules are running, Protect high CPA, Trim keywords and Keep best variant.",
      },
      {
        title: "See which keywords pay back",
        body: "Revenue from the source you already use appears next to the spend of every keyword.",
        alt: "Keywords with their revenue over the last 7 days and ROAS: two above 1x in green, one below it in orange.",
      },
      {
        title: "Grow the portfolio with the same team",
        body: "Bulk edits apply across countries and apps at once. Per-app roles keep client accounts separate.",
        alt: "Apps: three active apps on three accounts, each with its storefronts.",
      },
      {
        title: "Know what each bid defends",
        body: "App Insights shows your organic rank and search popularity for every keyword.",
        alt: "Paid and organic over the last 7 days: organic rank #3, paid bid $0.91 and a line for each.",
      },
    ],
  },
  price: {
    title: "What it costs",
    lede: "Every feature on one plan, at any spend. Enterprise adds a custom rate, an SLA and a specialist who can run your campaigns. Apple Ads spend is billed by Apple. Details on the pricing page.",
    link: "See pricing",
    columns: ["Promobile Core", "Promobile Enterprise"],
    /** Each row's name, then Core and Enterprise. */
    rows: [
      ["Free trial", trial, trial],
      ["Price", monthly, "Custom rate"],
      ["Annual billing", annual, "Annual contract"],
      ["ASO tools", "Included", "Included"],
    ],
    note: "Join Promobile during early access and your rate stays the same for as long as you are a customer",
  },
  migrate: {
    title: "Live in minutes, nothing to migrate",
    lede: "Access takes minutes, and your first IF/THEN bundle gets built with you on the onboarding call.",
    steps: [
      {
        title: "Connect Apple Ads",
        body: "Authorize with your Apple ID; campaigns and bids stay where they are.",
      },
      {
        title: "Plug in your data",
        body: "Link App Store Connect, an MMP or a subscription service to start pulling in post-install events and payments.",
      },
      {
        title: "Build, automate and scale",
        body: "Create campaigns, automate bids and budgets with event-based rules and ready-made templates, and expand across apps and regions.",
      },
    ],
    chips: ["Campaigns", "Keywords", "Bids", "Rules"],
  },
  banner: {
    title: "Switch offer: up to 90 days of free trial",
    text: "Book a 30-minute walkthrough with your own campaign data",
  },
  faq: {
    title: "Questions to ask while evaluating",
    items: [
      {
        q: "How is Promobile priced?",
        a: "$149/mo + 2% of spend, or $1,490/yr + 2% of spend on annual billing. Enterprise has a custom rate. Apple bills ad spend separately.",
      },
      {
        q: "Is there a free trial?",
        a: "Yes, 30 days for approved teams. Teams moving from another tool can also get our switch offer: up to 90 days free. [Request a trial](#trial).",
      },
      { q: "What does the plan include?", a: "All features in one plan." },
      {
        q: "Is an MMP required?",
        a: "No. Subscription platforms and App Store Connect send revenue directly. An MMP works too.",
      },
      {
        q: "Which campaigns can I run?",
        a: "All four placements: Search Results, Search tab, Today tab and Product Pages. Search Results campaigns can be Discovery, Broad, Exact, SKAC or SKAG.",
      },
      {
        q: "How many people can use Promobile?",
        a: "Unlimited seats, with four roles per app.",
      },
      {
        q: "Do I get a dedicated manager?",
        a: "Yes, on every plan, starting with a kickoff call for rules and integrations. On Enterprise, our specialist can also run your campaigns.",
      },
      {
        q: "Does Promobile cover ASO?",
        a: "Yes. App Insights shows keyword popularity, difficulty and organic rank next to the bid.",
      },
      {
        q: "Can an AI assistant work with Promobile?",
        a: "Yes, any MCP-compatible assistant. It writes changes only after you approve them.",
      },
    ],
  },
};

const asapty: ComparePage = {
  slug: "asapty",
  name: "Asapty",
  product: "Asapty Campaign Manager",
  meta: {
    title: "Asapty alternative for Apple Ads — Promobile",
    description:
      "Promobile vs Asapty, feature by feature: automation, bidding, revenue cohorts, keyword data, service and price.",
  },
  hero: {
    eyebrow: "Promobile vs Asapty",
    title: "Looking for an Asapty Campaign Manager alternative for Apple Ads?",
  },
  table: {
    title: "Promobile vs Asapty",
    columns: ["Asapty Pro", "Asapty Growth"],
    groups: [
      {
        title: "Campaign setup",
        rows: [
          ["SKAC (one keyword per campaign)", true, np, np],
          ["SKAG (one keyword per ad group)", true, true, true],
          ["Keyword discovery campaigns", true, true, true],
          ["Automatic campaign split by country", true, np, np],
          ["Custom Product Page testing", "Yes", np, true],
          ["Bulk actions", true, true, true],
        ],
      },
      {
        title: "Automation",
        rows: [
          ["Rule templates", "18", np, np],
          ["Custom IF/THEN rules", true, true, true],
          ["Rules on campaigns, ad groups, keywords", true, true, true],
          [
            "Rule actions",
            "Bids, budgets, keywords",
            "Bids, budgets, keywords",
            "Bids, budgets, keywords",
          ],
          ["Rule schedule", "Every 15 min to weekly", "Custom", "Custom"],
          ["Dry-run on past data", true, np, np],
          ["Bid limits and spend guardrails", true, np, np],
          ["Alerts", "Email, Slack, webhooks", "Slack reports", "Slack reports"],
          ["Change log", true, np, np],
        ],
      },
      {
        title: "Bidding",
        rows: [
          ["Manual bidding", true, true, true],
          ["Maximize Conversions", true, np, np],
          ["Event-based optimization (Ramp-Up)", true, true, true],
          ["Target CPA bidding (tCPA)", true, false, true],
          ["Target ROAS bidding (tROAS)", true, false, true],
          ["Budget management", true, true, true],
        ],
      },
      {
        title: "Revenue and cohorts",
        rows: [
          ["Revenue from MMPs", true, true, true],
          ["Revenue from subscription platforms", true, true, true],
          ["MMP required", "No", "No", "No"],
          ["Cohort window", "Up to D370", np, np],
        ],
      },
      {
        title: "Data",
        rows: [
          ["Apple Ads data refresh", refresh, np, np],
          ["History on connection", history, np, np],
          ["Hourly campaign data", true, true, true],
          ["Number of apps", "Unlimited", "Unlimited", "Unlimited"],
        ],
      },
      {
        title: "Keywords and market data",
        rows: [
          ["Keyword suggestions", true, true, true],
          ["Keyword popularity", true, true, true],
          ["Organic rank next to the bid", true, np, np],
          ["Top organic apps per keyword", "Top 5", "Top 5", "Top 5"],
          ["Keyword difficulty", true, np, np],
          ["Keyword tracking", true, np, np],
          ["App ratings", true, np, np],
          ["App reviews", true, np, np],
          ["Impression share", true, true, true],
          ["Competitor data", true, false, "Auction Insights"],
        ],
      },
      { title: "AI", rows: [["MCP access for AI assistants", true, np, np]] },
      {
        title: "Team and access",
        rows: [
          ["Seats", "Unlimited", np, np],
          ["Roles per app", "4", np, np],
        ],
      },
      {
        title: "Service",
        rows: [
          ["Onboarding", onboarding, "Guided setup on a demo", "Guided setup on a demo"],
          ["Support", support, np, np],
          [
            "Campaigns run by a specialist",
            "On Enterprise",
            "Agency plan, from $1,000/mo",
            "Agency plan, from $1,000/mo",
          ],
          ["Dedicated account manager", true, np, np],
        ],
      },
      {
        title: "Cost",
        rows: [
          ["Monthly billing", monthly, "Free up to $10K/mo spend, then $200/mo", "From $400/mo"],
          ["Annual billing", annual, np, np],
          ["Ad spend limit", "Unlimited", np, np],
          ["Free trial", trial, ">$10K/mo – 2 weeks free trial\n<$10K/mo – for free", "2 weeks"],
        ],
      },
    ],
    note: `Sources: Asapty pricing, checked ${CHECKED}.`,
    compact: true,
  },
  price: {
    columns: ["Asapty Pro", "Asapty Growth"],
    rows: [
      ["2 weeks", "2 weeks"],
      ["Free up to $10K/mo spend, then $200/mo", "From $400/mo"],
      [np, np],
      ["Partly", "Partly"],
    ],
  },
  both: { q: "Can I run Promobile and Asapty at the same time?", a: bothAnswer },
};

const splitmetrics: ComparePage = {
  slug: "splitmetrics",
  name: "SplitMetrics",
  product: "SplitMetrics Acquire",
  meta: {
    title: "SplitMetrics Acquire alternative for Apple Ads — Promobile",
    description:
      "Promobile vs SplitMetrics Acquire, feature by feature: automation, bidding, revenue cohorts, keyword data, service and price.",
  },
  hero: {
    eyebrow: "Promobile vs SplitMetrics Acquire",
    title: "Looking for a SplitMetrics Acquire alternative for Apple Ads?",
  },
  table: {
    title: "Promobile vs SplitMetrics Acquire",
    columns: ["SplitMetrics Acquire Starter", "SplitMetrics Acquire Enterprise"],
    groups: [
      {
        title: "Campaign setup",
        rows: [
          ["SKAC (one keyword per campaign)", true, np, np],
          ["SKAG (one keyword per ad group)", true, true, true],
          ["Keyword discovery campaigns", true, true, true],
          ["Automatic campaign split by country", true, false, true],
          ["Custom Product Page testing", true, false, true],
          ["Bulk actions", true, true, true],
        ],
      },
      {
        title: "Automation",
        rows: [
          ["Rule templates", "18", true, true],
          ["Active rules", "Unlimited", "8", "Unlimited"],
          ["Custom IF/THEN rules", true, true, true],
          ["Rules on campaigns, ad groups, keywords", true, true, true],
          [
            "Rule actions",
            "Bids, budgets, keywords",
            "Bids, budgets, keywords",
            "Bids, budgets, keywords",
          ],
          ["Rule schedule", "Every 15 min to weekly", "Daily", "Hourly"],
          ["Dry-run on past data", true, np, np],
          ["Bid limits and spend guardrails", true, true, true],
          ["Alerts", "Email, Slack, webhooks", "Email, Slack", "Email, Slack"],
          ["Change log", true, np, true],
        ],
      },
      {
        title: "Bidding",
        rows: [
          ["Manual bidding", true, true, true],
          ["Maximize Conversions", true, true, true],
          ["Event-based optimization", true, false, true],
          ["Target CPA bidding (tCPA)", true, false, true],
          ["Target ROAS bidding (tROAS)", true, false, true],
          ["Budget management", true, true, true],
        ],
      },
      {
        title: "Revenue and cohorts",
        rows: [
          ["Revenue from MMPs", true, true, true],
          ["Revenue from subscription platforms", true, true, true],
          ["MMP required", "No", "No", "No"],
          ["Cohort window", "Up to D370", false, "Up to D360"],
        ],
      },
      {
        title: "Data",
        rows: [
          [
            "Apple Ads data refresh",
            refresh,
            "Every 2-3 hours, daily data",
            "Every 2-3 hours, hourly data",
          ],
          ["History on connection", history, "12 months", "Full history"],
          ["Hourly campaign data", true, false, true],
          ["Number of apps", "Unlimited", "Unlimited", "Unlimited"],
        ],
      },
      {
        title: "Keywords and market data",
        rows: [
          ["Keyword suggestions", true, "150 a day per app", "Unlimited"],
          ["Keyword popularity", true, true, true],
          ["Organic rank next to the bid", true, true, true],
          ["Top organic apps per keyword", "Top 5", np, np],
          ["Keyword difficulty", true, np, np],
          ["Keyword tracking", true, false, false],
          ["App ratings", true, false, false],
          ["App reviews", true, false, false],
          ["Impression share", true, true, true],
          ["Competitor data", true, false, true],
        ],
      },
      { title: "AI", rows: [["MCP access for AI assistants", true, np, np]] },
      {
        title: "Team and access",
        rows: [
          ["Seats", "Unlimited", "1", "Custom"],
          ["Roles per app", "4", np, np],
        ],
      },
      {
        title: "Service",
        rows: [
          ["Onboarding", onboarding, np, true],
          ["Support", support, "Chat", "Chat, priority with custom SLA"],
          [
            "Campaigns run by a specialist",
            "On Enterprise",
            "Separate service",
            "Separate service",
          ],
          ["Dedicated account manager", true, false, true],
        ],
      },
      {
        title: "Cost",
        rows: [
          ["Monthly billing", monthly, "Free up to $25,000 monthly ad spend", "Custom"],
          ["Annual billing", annual, np, np],
          ["Ad spend limit", "Unlimited", "$25K/mo", "Unlimited"],
          [
            "Sold separately",
            "All included",
            "App Intelligence ($500/mo), Iris AI agent, App Radar for ASO",
            "App Intelligence ($500/mo), Iris AI agent, App Radar for ASO",
          ],
          ["Free trial", trial, "Free plan, no time limit", np],
        ],
      },
    ],
    note: `Sources: SplitMetrics pricing and help pages, checked ${CHECKED}.`,
  },
  price: {
    columns: ["SplitMetrics Acquire Starter", "SplitMetrics Acquire Enterprise"],
    rows: [
      ["Free plan, no time limit", np],
      ["Free up to $25K/mo spend", "By quote"],
      [np, np],
      ["App Radar, separate plan from €69/mo", "App Radar, separate plan from €69/mo"],
    ],
  },
  both: { q: "Can I run Promobile and SplitMetrics Acquire at the same time?", a: bothAnswer },
};

const apptweak: ComparePage = {
  slug: "apptweak",
  name: "AppTweak",
  product: "AppTweak Campaign Manager",
  meta: {
    title: "AppTweak Campaign Manager alternative for Apple Ads — Promobile",
    description:
      "Promobile vs AppTweak Campaign Manager, feature by feature: automation, bidding, revenue cohorts, keyword data, service and price.",
  },
  hero: {
    eyebrow: "Promobile vs AppTweak",
    title: "Looking for an AppTweak Campaign Manager alternative for Apple Ads?",
  },
  table: {
    title: "Promobile vs AppTweak Campaign Manager",
    columns: ["AppTweak Campaign Manager (Manage)", "AppTweak Campaign Manager (Enterprise)"],
    groups: [
      {
        title: "Campaign setup",
        rows: [
          ["SKAC (one keyword per campaign)", true, np, np],
          ["SKAG (one keyword per ad group)", true, np, np],
          ["Keyword discovery campaigns", true, true, true],
          ["Automatic campaign split by country", true, np, np],
          ["Custom Product Page testing", true, true, true],
          ["Bulk actions", true, true, true],
        ],
      },
      {
        title: "Automation",
        rows: [
          ["Rule templates", "18", np, np],
          ["Custom IF/THEN rules", true, true, true],
          ["Rules on campaigns, ad groups, keywords", true, true, true],
          [
            "Rule actions",
            "Bids, budgets, keywords",
            "Bids, budgets, keywords",
            "Bids, budgets, keywords",
          ],
          ["Rule schedule", "Every 15 min to weekly", "Daily or weekly", "Daily or weekly"],
          ["Dry-run on past data", true, np, np],
          ["Bid limits and spend guardrails", true, np, np],
          ["Alerts", "Email, Slack, webhooks", "Email, in-platform", "Email, in-platform"],
          ["Change log", true, true, true],
        ],
      },
      {
        title: "Bidding",
        rows: [
          ["Manual bidding", true, true, true],
          ["Maximize Conversions", true, np, np],
          ["Event-based optimization (Ramp-Up)", true, true, true],
          ["Target CPA bidding (tCPA)", true, true, true],
          ["Target ROAS bidding (tROAS)", true, true, true],
          ["Budget management", true, true, true],
        ],
      },
      {
        title: "Revenue and cohorts",
        rows: [
          ["Revenue from MMPs", true, true, true],
          ["MMP required", "No", "For ROAS and event goals", "For ROAS and event goals"],
          ["Cohort window", "Up to D370", np, np],
        ],
      },
      {
        title: "Data",
        rows: [
          ["Apple Ads data refresh", refresh, "Every 24 hours", "Every 24 hours"],
          [
            "History on connection",
            history,
            "89 days daily, 23 months monthly",
            "89 days daily, 23 months monthly",
          ],
          ["Hourly campaign data", true, np, np],
          ["Number of apps", "Unlimited", "Unlimited", "Unlimited"],
        ],
      },
      {
        title: "Keywords and market data",
        rows: [
          ["Keyword suggestions", true, true, true],
          ["Organic rank next to the bid", true, true, true],
          ["Top organic apps per keyword", "Top 5", np, np],
          ["Keyword popularity", true, np, np],
          ["Keyword difficulty", true, np, np],
          ["Keyword tracking", true, true, true],
          ["App ratings", true, "Separate product", "Separate product"],
          ["App reviews", true, "Separate product", "Separate product"],
          ["Impression share", true, true, true],
          ["Competitor data", true, np, true],
        ],
      },
      { title: "AI", rows: [["MCP access for AI assistants", true, np, np]] },
      {
        title: "Team and access",
        rows: [
          ["Seats", "Unlimited", "3", "Custom"],
          ["Roles per app", "4", np, np],
        ],
      },
      {
        title: "Service",
        rows: [
          ["Onboarding", onboarding, np, "Hands-on onboarding and training"],
          ["Support", support, np, "Priority, private Slack channel"],
          [
            "Campaigns run by a specialist",
            "On Enterprise",
            "Separate service",
            "Separate service",
          ],
          ["Dedicated account manager", true, true, true],
        ],
      },
      {
        title: "Cost",
        rows: [
          ["Monthly billing", monthly, "Free up to $25K/mo spend, then 4% above it", "Custom"],
          ["Annual billing", annual, np, np],
          ["Ad spend limit", "Unlimited", np, np],
          [
            "Sold separately",
            "All included",
            "ASO Intelligence, from $949/yr",
            "ASO Intelligence, from $949/yr",
          ],
          ["Free trial", trial, "30 days", np],
        ],
      },
    ],
    note: `Sources: AppTweak pricing and product page, checked ${CHECKED}.`,
  },
  price: {
    columns: ["Campaign Manager (Manage)", "Campaign Manager (Enterprise)"],
    rows: [
      ["30 days", np],
      ["Free up to $25K/mo spend, then 4% above it", "By quote"],
      [np, np],
      [
        "ASO Intelligence, separate plan from $79/mo",
        "ASO Intelligence, separate plan from $79/mo",
      ],
    ],
  },
  both: {
    q: "Can I run Promobile and AppTweak Campaign Manager at the same time?",
    a: "Yes, while you evaluate. Keep automations on in one tool only, so one system changes your bids.",
  },
  priceLede:
    "Every feature on one plan, at any spend. Enterprise adds a custom rate, a dedicated manager and an SLA. Apple Ads spend is billed by Apple. Details on the pricing page.",
};

const mobileaction: ComparePage = {
  slug: "mobileaction",
  name: "MobileAction",
  product: "MobileAction CMP",
  meta: {
    title: "MobileAction CMP alternative for Apple Ads — Promobile",
    description:
      "Promobile vs MobileAction CMP, feature by feature: automation, bidding, revenue cohorts, keyword data, service and price.",
  },
  hero: {
    eyebrow: "Promobile vs MobileAction CMP",
    title: "Looking for a MobileAction CMP alternative for Apple Ads?",
  },
  table: {
    title: "Promobile vs MobileAction CMP",
    columns: ["MobileAction CMP Free", "MobileAction CMP Enterprise"],
    groups: [
      {
        title: "Campaign setup",
        rows: [
          ["SKAC (one keyword per campaign)", true, np, np],
          ["SKAG (one keyword per ad group)", true, np, np],
          ["Keyword discovery campaigns", true, true, true],
          ["Automatic campaign split by country", true, np, np],
          ["Custom Product Page testing", true, false, true],
          ["Bulk actions", true, true, true],
        ],
      },
      {
        title: "Automation",
        rows: [
          ["Rule templates", true, true, true],
          ["Custom IF/THEN rules", true, true, true],
          ["Rules on campaigns, ad groups, keywords", true, true, true],
          [
            "Rule actions",
            "Bids, budgets, keywords, conflict check",
            "Bids, budgets, keywords, CPPs",
            "Bids, budgets, keywords, CPPs",
          ],
          ["Rule schedule", "Every 15 min to weekly", "From hourly", "From hourly"],
          ["Dry-run on past data", true, np, np],
          ["Bid limits and spend guardrails", true, np, np],
          ["Alerts", "Email, Slack, webhooks", "Email, Slack", "Email, Slack"],
          ["Change log", true, true, true],
        ],
      },
      {
        title: "Bidding",
        rows: [
          ["Manual bidding", true, true, true],
          ["Maximize Conversions", true, np, true],
          ["Event-based optimization", true, false, true],
          ["Target CPA bidding (tCPA)", true, false, true],
          ["Target ROAS bidding (tROAS)", true, false, true],
        ],
      },
      {
        title: "Revenue and cohorts",
        rows: [
          ["Revenue from MMPs", true, true, true],
          ["Revenue from subscription platforms", true, np, np],
          ["MMP required", "No", "For revenue and events", "For revenue and events"],
          ["Cohort window", "Up to D370", np, "ROAS goals up to D60"],
        ],
      },
      {
        title: "Data",
        rows: [
          ["Apple Ads data refresh", refresh, np, np],
          ["Hourly campaign data", true, np, np],
          ["Number of apps", "Unlimited", np, np],
        ],
      },
      {
        title: "Keywords and market data",
        rows: [
          ["Keyword suggestions", true, np, true],
          ["Keyword popularity", true, np, np],
          ["Organic rank next to the bid", true, false, false],
          ["Top organic apps per keyword", "Top 5", np, np],
          ["Keyword difficulty", true, false, false],
          ["Keyword tracking", true, false, false],
          ["App ratings", true, false, false],
          ["App reviews", true, false, false],
          ["Impression share", true, np, true],
          ["Competitor data", true, false, true],
        ],
      },
      {
        title: "AI",
        rows: [
          ["MCP access for AI assistants", true, "Read-only, API plan", "Read-only, API plan"],
        ],
      },
      {
        title: "Team and access",
        rows: [
          ["Seats", "Unlimited", "1", "Custom"],
          ["Roles per app", "4", np, np],
        ],
      },
      {
        title: "Service",
        rows: [
          ["Onboarding", onboarding, np, true],
          ["Support", support, "Help center, live chat", "Help center, live chat"],
          [
            "Campaigns run by a specialist",
            "On Enterprise",
            "Separate service",
            "Separate service",
          ],
          ["Dedicated account manager", true, false, true],
        ],
      },
      {
        title: "Cost",
        rows: [
          ["Monthly billing", monthly, "Free", "Custom"],
          ["Annual billing", annual, np, np],
          ["Ad spend limit", "Unlimited", "$10K/mo", "Unlimited"],
          [
            "Sold separately",
            "All included",
            "ASO Intelligence from $15/mo, Search Ads Intelligence, API",
            "ASO Intelligence from $15/mo, Search Ads Intelligence, API",
          ],
          ["Free trial", trial, "Free plan", "Limited-time trial"],
        ],
      },
    ],
    note: `Sources: MobileAction pricing, checked ${CHECKED}.`,
  },
  price: {
    columns: ["MobileAction CMP Free", "MobileAction CMP Enterprise"],
    rows: [
      ["Free plan", "Limited-time trial"],
      ["Free up to $10K/mo spend", "By quote"],
      [np, np],
      [
        "ASO Intelligence, separate plan from $15/mo",
        "ASO Intelligence, separate plan from $15/mo",
      ],
    ],
  },
  both: { q: "Can I run Promobile and MobileAction CMP at the same time?", a: bothAnswer },
};

/** In the order /vs lists them. */
export const comparePages: ComparePage[] = [asapty, splitmetrics, apptweak, mobileaction];
