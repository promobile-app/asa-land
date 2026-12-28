/** English source copy. The shape is pinned by `Content` in ./types. */
import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Promobile — Apple Ads campaign management and automation platform",
    description:
      "Run Apple Ads past the install: one funnel from tap to revenue, rules you can test first, every core feature included. No minimum ad spend.",
    ogAlt: "Promobile — Apple Ads campaign management and automation platform",
  },

  nav: {
    home: "Promobile, to the top",
    mainLabel: "Main",
    dockLabel: "Sections",
    pricing: "Pricing",
    blog: "Blog",
    compare: "Compare",
    logIn: "Log in",
    bookDemo: "Book a demo",
    languageGroup: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
  },

  hero: {
    title: "Apple Ads campaign management\nand automation platform",
    subtitle: "Every feature included. No minimum fee. 30 days free trial for approved teams",
    primary: "Book a demo",
    secondary: "Request a trial",
    loopAlt:
      "Promobile Keywords table: a rule cut three CPT bids, each old bid struck through next to the new one.",
    loopCaption: "Live product dashboard",
  },

  stack: { label: "Fits your stack", aria: "Integrations" },

  funnel: {
    title: "Go beyond installs & see the full funnel",
    listLabel: "What Promobile adds on top of Apple Ads",
    items: [
      {
        title: "From acquisition to in-app results",
        body: "Apple Ads shows how your campaigns drive installs. Promobile combines your performance data with in-app events and revenue, giving you the full funnel in one place.",
        alt: "Funnel from impressions to revenue: Apple Ads data up to installs, in-app events and revenue after.",
      },
      {
        title: "Cohorts to day 370",
        body: "Track keyword cohorts for up to 370 days after install and see how ROAS changes over time.",
        alt: "Revenue cohorts table: ROAS by day after install for monthly cohorts, from day 1 to day 370.",
      },
      {
        title: "Rules act on it",
        body: "They check your data and make changes automatically, every 15 minutes or less often.",
        alt: "An automation rule checks keywords every 15 minutes and lowers three bids by 8 percent.",
      },
    ],
  },

  safe: {
    title: "Test every rule before it touches your budget",
    items: [
      {
        title: "A 7-day preview",
        body: "Dry Run uses historical data to show how your rule would behave over 7 days, without changing live bids.",
        alt: "Dry run: replay of a rule on the last 7 days. 18 bids would change, CPA down 6.2%, Switch on button.",
      },
      {
        title: "Limits",
        body: "Set minimum and maximum bids and limit how many changes each rule can make per day.",
        alt: "Limits: bid floor $0.80, bid ceiling $2.50 and a daily cap of $200.",
      },
      {
        title: "Conflict check",
        body: "See potential conflicts with existing automations before you enable a new rule.",
        alt: "Conflict check: two rules change the same keywords, the conflict is flagged and Switch on is disabled.",
      },
      {
        title: "A log of everything, a retry for every failure.",
        body: "The reason from Apple attached to each rejected item and a re-run button beside it; human edits, queued operations and syncs sit in one timeline.",
        alt: "Log and retry: every operation in one timeline, the reason from Apple on each rejected item and a re-run button beside it.",
      },
    ],
  },

  steps: {
    title: "Live in minutes, nothing to migrate",
    items: [
      {
        label: "Step 1",
        title: "Connect Apple Ads",
        body: "Authorize with your Apple ID; campaigns and bids stay where they are.",
        alt: "Apple Account settings: a list of linked accounts, each marked Synced, with a Link account button.",
      },
      {
        label: "Step 2",
        title: "Plug in your data",
        body: "Link App Store Connect, an MMP or a subscription service to start pulling in post-install events and payments.",
        alt: "Integrations: mobile measurement partners and subscription analytics, most of them marked Connected.",
      },
      {
        label: "Step 3",
        title: "Build, automate and scale",
        body: "Create campaigns, automate bids and budgets with event-based rules and ready-made templates, and expand across apps and regions.",
        alt: "Automations: a list of rules with frequency, last run and on-off toggles, and rule templates below.",
      },
    ],
  },

  bento: {
    title: "Everything else you'd expect",
    items: [
      {
        title: "Every country in one launch",
        body: "A separate campaign per market in a single pass, Standard, SKAG or SKAC layouts and Ramp-Up for apps without history.",
        alt: "Launch setup: one shared campaign or a campaign per country, with five storefronts",
      },
      {
        title: "Organic rank next to paid",
        body: "Position by keyword from App Insights as a condition for bids, with current spend and status for any term right in the list.",
        alt: "Keyword list with organic rank, search volume and auction share",
      },
      {
        title: "Roles scoped per app",
        body: "Four permission tiers, no view beyond a person's allotted apps, notifications in Slack, email or a webhook.",
        alt: "Team list with a role, app access and status for each person",
      },
      {
        title: "Custom Product Page experiments",
        body: "Choose one at creation, or compare a few in Split and Rotation modes.",
        alt: "Ad groups in a custom product page split test, with the winner marked",
      },
      {
        title: "Bulk changes and scheduled reports",
        body: "Apply changes across apps and regions at once and receive reports on your schedule.",
        alt: "Active bulk tasks with live progress, and the event history below",
      },
    ],
  },

  mcp: {
    title: "Manage Promobile from your AI chat",
    lede: "Use an MCP-compatible assistant to update campaigns, bids and budgets without opening the platform. Changes are applied only after you confirm them.",
    facts: ["Free to connect", "Runs on your own tokens", "Works with any AI assistant"],
    worksWith: "Works with",
    tabsLabel: "What you can do from the chat",
    copy: "Copy connection prompt",
    copied: "Copied",
    scenarios: [
      {
        tab: "Bids",
        text: "Raise or lower bids by keyword, country or app with one sentence. Your assistant proposes the change and you confirm it before anything is applied.",
        prompt: "Raise bids 10% on my top 5 keywords in the US",
        label: "Proposed change",
        title: "5 keywords in the US",
        detail: "Bid $1.20 → $1.32, +10% on the top 5 by spend",
        confirm: "Confirm",
        cancel: "Cancel",
      },
      {
        tab: "Rules",
        text: "Set rules in plain language, like pausing keywords that spend without installs. Your assistant drafts the rule and you confirm it before it starts working.",
        prompt: "Pause any keyword that spent $50 with no installs",
        label: "Proposed rule",
        title: "Pause keywords with no installs",
        detail: "Spend over $50 in 7 days, checked daily",
        confirm: "Create rule",
        cancel: "Cancel",
      },
      {
        tab: "New campaigns",
        text: "Describe the campaign you need, with country, budget and keywords. Your assistant prepares it and you confirm before anything goes live.",
        prompt: "Launch my app in Germany with a $30 daily budget",
        label: "Proposed campaign",
        title: "Germany, $30 per day",
        detail: "Same keywords as your US campaign, starts tomorrow",
        confirm: "Launch",
        cancel: "Cancel",
      },
      {
        tab: "Reports",
        text: "Ask how your campaigns performed and get a clear answer in the chat. This only reads data, nothing is changed.",
        prompt: "How did my campaigns do last week?",
        label: "Last 7 days",
        title: "1,742 installs, +12%",
        detail: "Spend $4,180, CPA $2.40, best campaign: US Brand",
        confirm: "Open full report",
        cancel: null,
      },
    ],
  },

  team: {
    title: "Built by Apple Ads practitioners. Supported by experienced campaign managers",
    lede: "We’ve managed Apple Ads campaigns on other platforms, so we know the questions that come up along the way. Our team provides the hands-on support we always wanted ourselves.",
    pointsLabel: "Support on every plan",
    points: [
      "Shared Slack channel with your team",
      "Guided setup and help with your first rule",
      "Regular check-ins on your schedule",
      "Release dates for planned features",
    ],
    dialogAlt:
      "Sample conversation in a shared Slack channel: a customer asks why a rule paused keywords, the team explains and shows a dry run, then logs a feature request with a ship date.",
    dialog: [
      "The rule paused 12 keywords overnight. Was that expected?",
      "Yes, the floor you set was $0.80 and they dipped under it. Last night is in the log; here is a dry run with a $0.60 floor.",
      "Good. Could bulk bid changes work by tag?",
      "Added to the roadmap. Ship date: Dec 4.",
    ],
  },

  press: { label: "Distributed via", aria: "Press releases" },

  proof: {
    eyebrow: "The chart the headline is about",
    title: "One keyword, thirty days, both numbers.",
    keyword: "photo editor · US",
    range: "Last 30 days",
    placement: "Search results",
    legendPaid: "Paid installs",
    legendRank: "Organic rank",
    axisInstalls: "INSTALLS",
    axisRank: "RANK",
    launched: "CAMPAIGN LAUNCHED",
    ruleFired: "RULE FIRED · BID −18%",
    footA: "ORGANIC RANK AXIS INVERTED — UP IS BETTER",
    footB: "EVERY BID CHANGE PINNED TO THE DAY IT HAPPENED",
    tipPaid: "Paid installs",
    tipRank: "Organic rank",
    chartAria:
      "Paid installs plotted against the keyword's organic rank over thirty days",
  },

  trusted: {
    label: "Trusted by",
    parked: "Parked · no client logos yet",
  },

  dataset: {
    eyebrow: "Full-funnel reporting",
    title: "Three sources. One dataset. Nothing stitched together by hand.",
    funnel: ["SPEND", "INSTALL", "TRIAL", "PAID"],
    per: "per keyword, per geo",
    sources: [
      {
        kind: "Source 01",
        tone: "brand",
        title: "Apple Ads",
        claim: "Official API. Access granted by you, revoked in one click.",
        groups: [
          {
            label: null,
            items: [
              "Spend",
              "Impressions",
              "Taps",
              "Installs",
              "CPA",
              "Share of voice",
              "Search terms",
              "CPP performance",
            ],
          },
        ],
      },
      {
        kind: "Source 02",
        tone: "purple",
        title: "ASO data · App Insights",
        claim: "Our own index. Not a reseller's API.",
        groups: [
          {
            label: null,
            items: [
              "Search volume",
              "Difficulty",
              "Organic rank, daily",
              "Competitors on the keyword",
              "Suggested keywords",
              "Live rank updates",
            ],
          },
        ],
      },
      {
        kind: "Source 03",
        tone: "ok",
        title: "Your product data",
        claim: "13 event sources. Connected by us, not by your backend team.",
        groups: [
          {
            label: "Sources",
            items: [
              "App Store Connect",
              "MMP",
              "Subscription analytics",
              "Custom S2S",
              "RevenueCat",
              "Adapty",
              "Apphud",
              "Qonversion",
            ],
          },
          {
            label: "Events",
            items: [
              "Install",
              "Trial start",
              "Trial → paid",
              "Renewal",
              "Revenue",
              "Refund",
            ],
          },
        ],
      },
    ],
    node: { title: "One dataset", sub: "promobile.app" },
  },

  why: {
    eyebrow: "In order of what matters most",
    title: "Eight things you get here that you don't get elsewhere",
    items: [
      {
        title: "Paid and organic on one chart",
        body: "Paid installs plotted against the keyword's organic rank. See where paid is cannibalizing organic and where it's lifting it.",
      },
      {
        title: "Every change marked on the chart",
        body: "Rule triggers, manual edits and launches, all pinned to the metric line. See what happened that day without digging for it.",
      },
      {
        title: "Transparent automations",
        body: "Dry-run any rule against your own history first — see what it would have done over the last 7 days. Safety limits and a conflict checker built in.",
      },
      {
        title: "Per-app team access",
        body: "A media buyer at an agency sees only their app. Unlimited seats, and inviting someone takes ten seconds.",
      },
      {
        title: "Facts, not scores",
        body: "No App Power. No KEI. No Chance score. No auto-insight that can't explain itself. We show you the data and hand you the controls.",
      },
      {
        title: "13 event sources",
        body: "Four subscription analytics platforms — RevenueCat, Adapty, Apphud, Qonversion — plus Custom S2S for your own backend.",
      },
      {
        title: "Your own ASO data, inside the ad account",
        body: "Search volume, difficulty and organic rank from App Insights — right in keyword suggestions and rule conditions.",
      },
      {
        title: "Nothing locked behind a higher tier",
        body: "$149 a month plus 2% of spend. Unlimited apps, keywords and automations. There's no higher tier to upgrade to.",
      },
    ],
  },

  box: {
    eyebrow: "What's in the box",
    title: "The whole Apple Ads surface, in editable tables",
    items: [
      {
        title: "All four Apple Ads placements, one workspace",
        body: "Today tab, Search tab, Search results, and Product pages; campaigns, ad groups, keywords, and negative keywords in editable tables with bulk actions.",
        wide: false,
      },
      {
        title: "Launch wizard with structure presets",
        body: "Standard, Campaign per Keyword (SKAC), and Ad Group per Keyword (SKAG), plus campaign cloning and draft saving.",
        wide: false,
      },
      {
        title: "Automation rules",
        body: "An IF/THEN rule builder plus 18 ready-made templates for bids, keyword hygiene, budgets, and alerts.",
        wide: false,
      },
      {
        title: "Goal-based optimization",
        body: "tCPA and tROAS targets, plus Ramp-Up for zero-history launches (our take on Quick Start).",
        wide: false,
      },
      {
        title: "Custom Product Pages",
        body: "Pick CPPs at launch, swap them at the ad group level, and A/B test them (Split and Rotation modes).",
        wide: false,
      },
      {
        title: "One Activity log for everything",
        body: "Rule triggers, manual edits, bulk jobs with live progress, and account syncs — plus one-click retry for anything that fails.",
        wide: false,
      },
      {
        title: "Reporting that fits your workflow",
        body: "Time-series charts, entity comparison, pivot tables, and scheduled reports delivered via email, Slack, or a webhook.",
        wide: true,
      },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "One plan for everyone",
    amount: 149,
    per: "/ month",
    plusPre: "+",
    plusStrong: "2%",
    plusPost: "of ad spend you manage through us",
    annual: "$1,490 / YEAR — TWO MONTHS FREE",
    facts: [
      {
        title: "The same plan for everyone",
        body: "Same product, same features, same price.",
      },
      {
        title: "Your plan never changes as you scale",
        body: "No spend threshold that moves you to a higher tier.",
      },
      {
        title: "Nothing is locked",
        body: "Unlimited apps, keywords, automations and seats.",
      },
    ],
    meta: [
      { label: "Tiers available", value: "1" },
      { label: "Spend gates", value: "0" },
      { label: "Seats", value: "unlimited" },
    ],
    cta: "Book a demo",
  },

  faq: {
    title: "Questions and answers",
    items: [
      {
        q: "How does Promobile reach my Apple Ads account?",
        a: "Through Apple sign-in, at the level you pick; revoke it any time from the API tab in your Apple Ads settings.",
      },
      {
        q: "Why Promobile instead of Apple Ads on its own?",
        a: "Apple Ads alone stops at manual bids and same-day numbers; Promobile adds conditional logic, bulk changes and the money side.",
      },
      {
        q: "What does the price cover?",
        a: "$149 a month + 2% of Apple Ads spend, or $1,490 a year + the same 2%. No meter on apps, keywords, seats.",
      },
      {
        q: "What can campaigns be optimized toward?",
        a: "Whatever your integration passes on, as a tCPA or tROAS goal.",
      },
      {
        q: "Do I need an MMP or subscription analytics?",
        a: "No. Even then, campaigns and Apple Ads metrics are fully available; tROAS requires an income feed.",
      },
      {
        q: "How fast can we move over from another tool?",
        a: "Nothing to migrate, everything stays in Apple Ads. Access takes minutes, and your first IF/THEN bundle gets built with you on the onboarding call.",
      },
      {
        q: "Can multiple Apple Ads logins and people share one workspace?",
        a: "Yes, each one confined to their own apps, at no charge per user.",
      },
      {
        q: "Can Promobile work with limited access to a client’s Apple Ads account?",
        a: "Yes. Your Apple ID needs the Account Admin or Campaign Group Manager role to connect. If you have neither role, the client’s admin needs to authorize the connection.",
      },
      {
        q: "What support comes with the plan?",
        a: "A guided setup session, reviews on your cadence, and roadmap requests with a ship date.",
      },
    ],
  },

  cta: {
    title: "Spend less time\non bids, more on growth",
    lede: "30-day free trial for approved teams, then $149 a month plus 2% of ad spend. No minimums, no seat fees.",
    pricing: "See pricing",
    primary: "Book a demo",
    secondary: "Request a trial",
  },

  notFound: {
    title: "This page does not exist",
    lede: "The link may be broken, or the page has moved. Let us take you back to something that works.",
    back: "Back to main",
  },

  waitlist: {
    title: "Join the wait list",
    lede: "We open accounts in batches. Leave an email and we'll tell you when yours is up.",
    emailLabel: "Work email",
    emailPlaceholder: "you@company.com",
    submit: "Join the wait list",
    submitting: "Sending…",
    done: "You're on the list. We'll be in touch.",
    errorEmail: "That doesn't look like an email address.",
    errorGeneric: "Something broke on our side. Try again in a minute.",
    close: "Close",
  },

  demo: {
    meta: {
      title: "Book a demo — Promobile",
      description:
        "See how Promobile helps you automate Apple Ads campaigns, connect spend to results and scale what works.",
    },
    title: "Book a demo",
    lede: "See how Promobile helps you automate campaigns, connect spend to results and scale what works.",
    previewAlt:
      "A new automation rule in Promobile: if CPA rises above $24, decrease the bid by 8%, between a floor of $0.80 and a ceiling of $2.50.",
    name: { label: "Full name", placeholder: "John Doe" },
    email: { label: "Work email", placeholder: "johndoe@email.com" },
    company: { label: "Company name", placeholder: "johndoe’s pepperridge" },
    role: {
      label: "Job Title",
      placeholder: "Select Role",
      options: [
        "UA manager / Head of UA",
        "Performance manager",
        "Marketing manager",
        "Founder / Co-founder",
        "ASA manager",
        "Other",
      ],
    },
    category: {
      label: "App Category",
      placeholder: "Select category",
      options: [
        "Business",
        "Education",
        "Entertainment",
        "Finance",
        "Games",
        "Health & Fitness",
        "Photo & Video",
        "Productivity",
        "Social Networking",
        "Sports",
        "Utilities",
        "Other",
      ],
    },
    spend: {
      label: "Monthly Apple Ads spend",
      options: ["Not running yet", "< $5k", "$5–25k", "$25–100k", "$100k+"],
    },
    consent: "I agree to the",
    privacy: "Privacy Policy",
    submit: "Book a demo",
    submitting: "Sending…",
    errorRequired: "Required",
    errorEmail: "Enter a valid email",
    errorGeneric: "Something broke on our side. Try again in a minute.",
    sentTitle: "Thank you! Your demo request is in",
    sentBody: "We’ll reach out within 1 business day to pick a time that works for you.",
    close: "Close",
  },

  legal: {
    title: "Legal",
    listLabel: "Legal documents",
  },

  cookies: {
    title: "We use cookies",
    description:
      "We use cookies to analyze traffic and improve your experience. You can accept all cookies or manage your preferences.",
    acceptAll: "Accept all",
    rejectAll: "Reject all",
    manage: "Manage preferences",
    preferences: "Cookie preferences",
    save: "Save preferences",
    close: "Close",
    necessary: {
      title: "Strictly necessary",
      description: "Required for the website to function. Always on.",
    },
    analytics: {
      title: "Analytics",
      description: "Help us understand how visitors use the site so we can improve it.",
    },
  },

  footer: {
    support: "Talk to the team",
    company: "Company",
    pricing: "Pricing",
    blog: "Blog",
    careers: "Careers",
    compare: "Compare",
    legal: "Legal",
    privacy: "Privacy policy",
    terms: "Terms of Use",
    refunds: "Refund policy",
    cookies: "Cookies",
    dpa: "DPA",
    sla: "SLA",
    cookieSettings: "Cookie settings",
    builtBy: "Built by MAS & Co LLC, Yerevan, Armenia",
    rights: "Copyright © Promobile, 2026",
  },

  mock: {
    nav: [
      "Overview",
      "Apple Ads",
      "Keywords",
      "Automations",
      "App Insights",
      "Reports",
      "Activity log",
      "Settings",
    ],
    activeNav: "Apple Ads",
    chips: ["Photo Editor · iOS", "United States", "Jul 1 – Jul 30", "Search results"],
    launch: "Launch campaign",
    kpis: [
      { label: "Spend", value: "$48,214", delta: "+6.2%", dir: "up" },
      { label: "Installs", value: "12,845", delta: "+9.4%", dir: "up" },
      { label: "CPA", value: "$3.75", delta: "−2.8%", dir: "down" },
      { label: "Trials", value: "3,120", delta: "+11.0%", dir: "up" },
      { label: "Trial to paid", value: "41.2%", delta: "+1.6pp", dir: "up" },
      { label: "Install match", value: "97.4%", delta: "MMP reconciled", dir: "up" },
    ],
    chartTitle: "Paid installs vs organic rank",
    chartTag: "KEYWORD: PHOTO EDITOR",
    activityTitle: "Activity log",
    activityTag: "LIVE",
    activity: [
      { tone: "purple", text: "Rule **Bid guard** lowered bids on 12 keywords", meta: "2 min ago · automation" },
      { tone: "ok", text: "Bulk edit applied to 48 keywords", meta: "14 min ago · k.orlova" },
      { tone: "sky", text: "Apple Ads account synced", meta: "1 h ago · system" },
      { tone: "warn", text: "CPP swapped on ad group **US / broad**", meta: "3 h ago · d.petrov" },
      { tone: "purple", text: "Rule **Pause zero-install** dry-run finished", meta: "5 h ago · automation" },
    ],
    tableHead: ["Keyword", "Rank", "Volume", "Spend", "Installs", "CPA", "Status"],
    rows: [
      { kw: "photo editor", rank: "#9", vol: "42,800", spend: "$12,480", inst: "3,204", cpa: "$3.90", status: "Active", tone: "on" },
      { kw: "photo editing app", rank: "#14", vol: "28,150", spend: "$8,940", inst: "2,410", cpa: "$3.71", status: "Active", tone: "on" },
      { kw: "collage maker", rank: "#6", vol: "19,720", spend: "$6,210", inst: "1,988", cpa: "$3.12", status: "Rule held", tone: "rule" },
      { kw: "background remover", rank: "#23", vol: "15,940", spend: "$5,870", inst: "1,204", cpa: "$4.88", status: "Active", tone: "on" },
      { kw: "picture editor", rank: "#31", vol: "11,300", spend: "$3,410", inst: "742", cpa: "$4.60", status: "Paused", tone: "pause" },
      { kw: "photo retouch", rank: "#48", vol: "7,880", spend: "$1,960", inst: "396", cpa: "$4.95", status: "Active", tone: "on" },
    ],
  },
};
