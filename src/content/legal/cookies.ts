import type { LegalDoc } from "./types";

export const cookies: LegalDoc = {
  slug: "cookies",
  title: "Cookie Policy",
  lede: "The cookies and similar technologies the site and the app use.",
  showLede: true,
  updated: "Last updated September 4, 2026",
  sections: [
    {
      title: "1. What this Policy covers",
      body: [
        '1.1 This Policy applies to our marketing website promobile.app (the "Website") and our product at ads.promobile.app (the "Service", as defined in our [Terms](/legal/terms)). promobile is built by MAS & Co LLC, Yerevan, Armenia ("we", "us"), the controller for cookies and usage statistics on our own pages. How we process Customer Data on your behalf is governed by the Terms and the [Data Processing Addendum](/legal/dpa), not this Policy. promobile is an Apple Search Ads automation tool that works on top of your Apple Ads (formerly Apple Search Ads) account; promobile is not affiliated with or endorsed by Apple Inc.',
        "1.2 This Policy is part of our [Privacy Policy](/legal/privacy). If the two differ on cookies, this Policy applies.",
      ],
    },
    {
      title: "2. What cookies and similar technologies are",
      body: [
        "A cookie is a small text file a website places on your device so it can recognize your browser later, for example to keep you signed in. Cookies set by promobile are first-party; cookies set by a company whose service is built into our pages, such as our support messenger, are third-party. Session cookies expire when you close your browser; persistent ones stay until they expire or you delete them. We also use localStorage — browser storage that stays on your device; we use it for your sign-in token and interface preferences — and tags, small scripts that load a third-party tool such as analytics. Durations below are the longest an item stays unless you delete it.",
      ],
    },
    {
      title: "3. Why we use them",
      body: [
        "3.1 Strictly necessary. Keep you signed in, protect requests against forgery, remember your cookie choice. Exempt from consent under the ePrivacy rules; the banner can't switch them off.",
        "3.2 Functional. Remember choices you make. Preferences you set yourself, such as light or dark theme, don't need consent. Third-party functional tools are set only when you use the feature that needs them: the support messenger loads, and sets its cookies, only when you open it.",
        "3.3 Analytics. Show us how the Service is used, in aggregate. Set only with your consent, wherever you visit from.",
        "3.4 Marketing. We use no marketing or advertising cookies on either domain. If that changes, we list them here and ask for fresh consent first. We don't sell personal information collected through cookies and don't use it for cross-context behavioral advertising; ad-personalization features in our analytics tools are off.",
      ],
    },
    {
      title: "4. Cookies we use",
      body: [
        "4.1 Website (promobile.app). The Website currently sets no cookies that require consent and no analytics or advertising tags. If we add analytics there, the banner and the table below will appear on the Website too.",
        "4.2 Service (ads.promobile.app).",
        {
          columns: "1.3fr 1fr 1.8fr 1.2fr 1.2fr",
          head: ["Name", "Provider", "Purpose", "Category", "Duration"],
          rows: [
            [
              "Authentication token (localStorage) and session identifier",
              "promobile (first party)",
              "Keeps you signed in; blocks request forgery",
              "Strictly necessary",
              "Until you sign out or the session expires",
            ],
            [
              "cc_cookie",
              "promobile (first party)",
              "Stores your consent choice",
              "Strictly necessary",
              "12 months",
            ],
            [
              "theme (localStorage)",
              "promobile (first party)",
              "Remembers light or dark theme",
              "Functional (exempt; set only when you change it)",
              "Until you clear browser storage",
            ],
            [
              "intercom-id-*, intercom-session-*, intercom-device-id-*",
              "Intercom (third party)",
              "Support messenger: chat history and session. Set only when you open the messenger",
              "Functional (set on your request)",
              "Up to 9 months (id, device-id); 7 days (session)",
            ],
            [
              "_ga, _ga_RW0KKEGRLX",
              "Google Analytics 4 (third party)",
              "Usage statistics: page paths and titles, sessions, browser type. GA4 doesn't store IP addresses; it derives an approximate location from them",
              "Analytics (consent)",
              "2 years",
            ],
          ],
        },
        "4.3 Google Tag Manager loads the analytics tag above only after you consent and sets no cookie itself; it's loaded only after consent, so nothing is sent to Google before you choose. Analytics receive page paths and titles only — never campaign, keyword, app or Workspace names, Apple Ads data, account identifiers or user IDs; Google Signals and ad personalization are off.",
        "4.4 Checkout and billing portal. Payments are handled by our Billing Provider (defined in our Terms). Its checkout and customer portal run on its own domain and set their own cookies, covered by its notices, not this Policy.",
        "4.5 Apple. Where we offer connection through Apple's authorization flow, you're redirected to Apple's own domain during sign-in, where Apple's cookies and privacy policy apply. Inviting our service user in your Apple Ads console or providing API credentials you generate involves no cookies on our side.",
        "4.6 Emails. Our product-news emails may include a tracked link showing whether you clicked it; transactional emails (invoices, alerts, reports) contain no tracking.",
      ],
    },
    {
      title: "5. Consent and how to manage cookies",
      body: [
        '5.1 Banner. On your first visit to the Service we show a banner, wherever you are. Nothing beyond strictly necessary cookies is set until you choose. "Accept all" and "Reject all" sit on the first layer with equal prominence, and you can choose by category. Scrolling or continuing to browse is not consent.',
        `5.2 Changing your mind. Open "Cookie settings" in the footer at any time. Withdrawing is as easy as consenting. When you withdraw a category we stop loading its tags on the next page load and delete the cookies in that category that we can delete (those set on our domain, such as _ga). Cookies set on a third party's own domain can only be removed in your browser; data already sent before withdrawal can't be recalled.`,
        "5.3 Records and renewal. Your choice is stored in cc_cookie in your browser and logged on our side (timestamp, categories, Policy version) so we can prove and honor it. We remember your choice — accept or reject — for 12 months, then ask again. We also ask again sooner if we add a new category of cookies (7.1). We never re-ask a rejection sooner than an acceptance.",
        "5.4 Browser controls. Your browser can block or delete cookies and clear localStorage; see its help pages.",
        "5.5 Consequences of blocking. Without strictly necessary storage you can't sign in to the Service. If you don't open the messenger, it never loads; email [hello@promobile.app](mailto:hello@promobile.app) instead. Clearing browser storage resets your theme.",
        '5.6 Browser signals. If your browser sends a Global Privacy Control signal, we treat it as "Reject all" for non-essential cookies, wherever you are.',
      ],
    },
    {
      title: "6. Third parties and transfers",
      body: [
        "6.1 Google (Tag Manager, Analytics 4): [policies.google.com/privacy](https://policies.google.com/privacy). Intercom: [intercom.com/legal/privacy](https://intercom.com/legal/privacy). Names are listed so your consent is informed; no partnership or endorsement is implied. We review this list every 6 months and after any tooling change.",
        "6.2 Data collected through first-party cookies is processed by us in Armenia and hosted by Amazon Web Services in Stockholm, Sweden. Google and Intercom may process data in the United States; both are certified under the EU–US Data Privacy Framework, and we additionally rely on the EU standard contractual clauses and the UK International Data Transfer Addendum. Ask [privacy@promobile.app](mailto:privacy@promobile.app) for a copy.",
      ],
    },
    {
      title: "7. Changes to this Policy",
      body: [
        "7.1 We update this Policy when we add or remove a tool or the law changes; the effective date at the top shows the current version. For material changes, such as a new analytics or marketing category, we show the banner again and ask for fresh consent.",
        "7.2 This Policy is written in English; if we publish a translation, the English version prevails.",
      ],
    },
    {
      title: "8. Contact",
      body: [
        "MAS & Co LLC, Yerevan, Republic of Armenia · [privacy@promobile.app](mailto:privacy@promobile.app) · [hello@promobile.app](mailto:hello@promobile.app). Our Privacy Policy lists the supervisory authorities you can complain to.",
      ],
    },
  ],
};
