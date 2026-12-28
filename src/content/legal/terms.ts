import type { LegalDoc } from "./types";

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of Use",
  lede: "The agreement between you and Promobile when you use the service.",
  updated: "Effective date: December 15, 2026",
  sections: [
    {
      title: "1. Who we are and what you're agreeing to",
      body: [
        '1.1 promobile is built by MAS & Co LLC, Yerevan, Republic of Armenia ("promobile", "we", "us").',
        '1.2 These Terms govern the website promobile.app (the "Website") and the promobile platform (the "Service"), including its API, integrations and documentation. They incorporate our [Privacy Policy](/legal/privacy), [Cookie Policy](/legal/cookies), [Refund Policy](/legal/refunds) and [Data Processing Addendum](/legal/dpa) ("DPA"). Every Enterprise subscription also includes the Enterprise Order accepted by both parties and the Enterprise Uptime SLA. We attach the applicable version of the SLA to each Enterprise Order. Section 21 sets the order of precedence. The standard DPA applies where we process personal data on your behalf, regardless of plan.',
        `1.3 You accept these Terms by creating an account, clicking "I agree", connecting an Apple Ads account or paying for the Service. If you do so for a company, you confirm you're authorized to bind it, and "you" means that company.`,
        "1.4 Business use only. The Service is offered to businesses and professionals for use in their trade or profession. By using it you confirm you're acting in that capacity. We don't accept consumer purchases. If mandatory law nonetheless treats you as a consumer, your statutory rights aren't affected; you ask us to start performing immediately on payment and acknowledge that any withdrawal right is lost for the period already used.",
        "1.5 You must be 18 or older.",
      ],
    },
    {
      title: "2. Definitions",
      body: [
        "Apple Ads — Apple's advertising platform, Apple Ads (formerly Apple Search Ads).",
        "Apple Terms — the Apple Advertising Services Terms of Service ([ads.apple.com/terms-of-service](https://ads.apple.com/terms-of-service)) and Apple Advertising Policies ([ads.apple.com/policies](https://ads.apple.com/policies)), as amended by Apple.",
        "Apple Ads Account — an Apple Ads account, organization or campaign group you connect to a Workspace.",
        "Workspace — your tenant in the Service: its apps, users, rules, integrations and history.",
        "Owner, Admin, Member, Viewer — Workspace roles (section 4).",
        "Customer Data — Apple Ads Data (campaign structure, metrics, search terms and change history synced from your Apple Ads Accounts) and Integration Data (events and data you route to the Service from measurement partners, subscription-analytics providers, App Store Connect or your own systems).",
        "Core Plan — the subscription at the prices in 8.1.",
        "Enterprise — a subscription on individually agreed terms under an Enterprise Order.",
        "Enterprise Order — a quote, order form or other written agreement expressly accepted by authorized representatives of both parties, including by electronic signature or other documented electronic acceptance.",
        "Base Fee — the fixed subscription fee in 8.1 or in the Enterprise Order.",
        "Usage Fee — the percentage of Spend in 8.1 or in the Enterprise Order.",
        "Spend — defined in 8.3.",
        "Billing Date — defined in 8.4.",
        'Billing Provider — Sold through Link, LLC (formerly Lemon Squeezy, LLC; a Stripe company), 222 South Main Street, Suite 500, Salt Lake City, Utah 84101, USA, acting as merchant of record and authorized reseller. Its buyer terms: [lemonsqueezy.com/buyer-terms](https://lemonsqueezy.com/buyer-terms). Every other reference in our documents to "our Billing Provider" means this entity.',
      ],
    },
    {
      title: "3. The Service",
      body: [
        "3.1 The Service is a management and automation layer on top of your own Apple Ads Account, working exclusively through Apple's official API. Campaigns, budgets, keywords and negatives live in your Apple Ads Account, not in promobile. If the Service is unavailable or you revoke access, your campaigns keep running in Apple Ads; only promobile's automations stop. Nothing is deleted.",
        "3.2 We provide the Service as described in these Terms and in any applicable Enterprise Order. Changes to features are governed by section 15.",
        "3.3 App Insights — promobile's own dataset of App Store search volume, keyword difficulty, organic rank and related figures — is built from public App Store data. These are estimates, provided for information, not measurements by Apple.",
        "3.4 The demo workspace uses sample data, is read-only and needs no account.",
        "3.5 Where available, you may connect a third-party AI assistant to your Workspace through an MCP-compatible connection. Everything sent to it goes at your direction under that assistant's terms.",
        "3.6 promobile is not affiliated with or endorsed by Apple Inc. Apple, App Store and Apple Ads are trademarks of Apple Inc.",
      ],
    },
    {
      title: "4. Accounts, Workspaces and roles",
      body: [
        "4.1 Register with accurate information and a work email, and keep it current. Keep your password confidential; you're responsible for activity under your account until you tell us it's been compromised.",
        "4.2 Roles: the Owner (one per Workspace) can't be removed and is the only one who can transfer ownership; an Admin has the same access as the Owner, including billing, the payment method, cancellation and every app; a Member works with campaigns and rules in the apps assigned to them; a Viewer has read-only access to assigned apps. Member and Viewer access is granted per app. There's no limit on seats.",
        "4.3 Everyone you invite must accept these Terms; you're responsible for their use of your Workspace. Invitations expire after 7 days. If you remove a user, rules they created keep running and are marked as created by a removed user.",
        "4.4 Every change in a Workspace — by a person or by a rule — is recorded in the Activity log, which is the record of what the Service did.",
      ],
    },
    {
      title: "5. Connecting your Apple Ads Account",
      body: [
        "5.1 You connect an Apple Ads Account by inviting our service user connect@promobile.app in your Apple Ads console with an API role, by providing API credentials you generate in Apple Ads, or, where we offer it, through Apple's own authorization flow (Sign in with Apple), in which an Apple Ads Account Admin or Campaign Group Manager selects the account and the access level. We never ask for, receive or store your Apple ID password. Credentials and tokens are encrypted at rest and deleted when access is revoked or the account is unlinked.",
        "5.2 By connecting, you confirm that you're authorized to grant that access for every organization and campaign group it covers, that you've accepted the Apple Terms, and that you'll comply with them for every campaign we manage for you. We act only within the access you grant and only on your instructions. Nothing in these Terms moves your obligations under the Apple Terms to promobile. You authorize Apple to contact you to verify our authorization, and you'll respond promptly.",
        "5.3 Connecting is all-or-nothing: we sync every organization and campaign group visible through the access you grant; there are no per-group toggles. To keep a campaign group out of promobile, restrict the access you grant in Apple Ads. If you grant read-only access, we can report but not manage; the Service shows a warning.",
        "5.4 You may revoke our access at any time in Apple Ads (Account Settings → API → Revoke Access, or by removing the invited user) or unlink the account in promobile (Settings → Apple accounts). Revocation ends our ability to read or change anything immediately; syncing stops; history already collected stays in your Workspace and is kept as described in section 7 of the [Privacy Policy](/legal/privacy).",
        "5.5 As between you and Apple, you remain solely responsible for your app, ad content, campaigns, targeting, keywords and Advertiser Data, for their compliance with the Apple Terms and applicable law, and for every payment due to Apple. Apple may reject content, suspend campaigns or accounts, change or withdraw its API and change the Apple Terms; we aren't liable for Apple's actions, and Apple's own reporting is the sole measurement of delivery and of what Apple bills you.",
        "5.6 You won't use the Service to generate automated, incentivized, fraudulent or otherwise invalid taps, impressions, installs, reviews or other actions, to circumvent Apple's or our security or rate limits, or to access an Apple Ads Account you aren't authorized to manage. We may suspend the Service immediately if we reasonably suspect any of this.",
        "5.7 Apple Ads reporting data is confidential information under the Apple Terms. We use it only to provide the Service to you and disclose it only inside your Workspace, to the destinations you configure, to our Billing Provider as the Spend figure needed to bill you, and to the sub-processors that host the Service. We don't combine it with third-party data to track individuals or devices.",
        "5.8 When Apple changes or retires an API (the Campaign Management API is retired on 26 January 2027), you may need to re-authorize the connection; we'll tell you in the Service and by email.",
      ],
    },
    {
      title: "6. Integrations and Customer Data",
      body: [
        "6.1 Optionally you may connect measurement partners (for example AppsFlyer or Adjust), subscription-analytics providers (RevenueCat, Adapty, Apphud, Qonversion), App Store Connect, your own backend through our Custom S2S endpoint, Slack or a webhook endpoint for notifications. Each connection uses credentials, tokens or secrets you provide or we generate; we store them encrypted. Some connectors are activated on your first request.",
        "6.2 You retain ownership of Customer Data. You grant us a non-exclusive right to use it as needed to provide and support the Service, carry out our obligations under the agreement and comply with law. Where the DPA, the Apple Terms and applicable law permit, we may produce aggregated and irreversibly anonymized information and use it to improve the Service, conduct research and build or improve forecasting models. That information cannot identify you, your apps, your campaigns or any individual. Section 5.7 continues to govern confidential Apple Ads Data.",
        "6.3 You confirm you have every right and consent needed for us to receive and process Integration Data. Where events contain device identifiers (for example IDFA or IDFV), you're responsible for the App Tracking Transparency permission Apple's terms require before such identifiers are used for attribution, and for any notices to your end users. Don't send us identifiers you aren't allowed to use. If you use the Service for a client, you confirm the client has authorized you to connect its accounts and engage us.",
        "6.4 Where we process personal data in Customer Data on your behalf, we act as your processor or, if you act for a controller, as your sub-processor under the DPA. If you are a processor, you confirm that the controller has authorized our appointment. The standard DPA forms part of these Terms for both plans.",
        "6.5 Disconnecting an integration stops the metrics that depend on it (for example ROAS and cohorts) and pauses rules that use them.",
      ],
    },
    {
      title: "7. Automations and your responsibility for Spend",
      body: [
        "7.1 Rules, goal-based optimization (tCPA, tROAS, Ramp-Up), bulk actions and Custom Product Page tests act only as you configure them. Before enabling a rule you can dry-run it against your own last 7 days of data; you can set bid floors and caps, daily action limits and use the conflict checker. You decide whether to use these guardrails.",
        "7.2 Apple charges your ad spend to your Apple Ads payment method. We never hold, advance or refund ad budget. You remain solely responsible for the budgets, bids and limits in your Apple Ads Account and for the Spend that results from rules and actions you enable, including while the Service or Apple's API is unavailable.",
        "7.3 If, because of a defect in the Service, a rule ran contrary to its configuration or failed to run when its conditions were met, tell us within 30 days with the rule name and dates. We'll review the Activity log with you and share it. If we confirm the defect, we refund the Usage Fee on the affected Spend and may credit more at our discretion, within the cap in section 17. Ad spend itself is billed by Apple and isn't reimbursed by us.",
      ],
    },
    {
      title: "8. Fees and billing",
      body: [
        "8.1 Core Plan. The Base Fee is $149 per month or $1,490 per year, plus a Usage Fee of 2% of Spend. The annual Base Fee is prepaid and the Usage Fee is charged monthly. The Core Plan includes the core product features with no limit on apps, keywords, rules or seats. Prices are in US dollars and exclude taxes. Enterprise pricing, term, renewal, invoicing and additional services are set out in the Enterprise Order. The Enterprise Uptime SLA is included in every Enterprise subscription and attached to each Enterprise Order. Section 8.15 explains which billing provisions apply to Enterprise.",
        "8.2 Billing Provider. Unless an Enterprise Order specifies a different arrangement, payments are collected by our Billing Provider as merchant of record and authorized reseller. It processes your payment, calculates and collects sales tax, VAT or GST based on the billing address and tax ID you enter at checkout, issues invoices and receipts electronically in its own name, holds your card details (we never receive full card numbers) and runs the customer portal where you update your card and see your billing history. Its buyer terms apply to the payment transaction; these Terms govern the Service. Charges appear on your card statement under our Billing Provider's descriptor.",
        "8.3 Spend is all ad spend reported by Apple Ads for the accounts, organizations and campaign groups within the access you grant while the Apple Ads connection is active during a subscription on a paid plan, including the grace period in 8.10 where applicable. This includes all campaigns within that scope, including campaigns you manage manually, campaigns that use no promobile automation and campaigns we can only view. Usage Fees accrue only during the overlap between an active Apple Ads connection and a subscription on a paid plan. Accrual ends when the account is unlinked, access is revoked or the subscription ends, whichever happens first. These limits apply to when the Spend was incurred. Turning off individual rules leaves the connection active. To keep a campaign group out of scope, restrict access in Apple Ads under 5.3. Spend in other currencies is converted to US dollars at the European Central Bank reference rate on the Billing Date. If the same campaign group is connected to more than one Workspace, we bill its Spend once, to the Workspace that connected it first.",
        "8.4 Billing Date. The monthly Billing Date is the day number on which the paid subscription was activated, or the last day of a month without that number. We charge the Usage Fee on actual Spend during any part of a billing period in which the connection is active, including a final partial period. Base Fee proration applies as expressly provided in the Refund Policy, these Terms or your Enterprise Order.",
        "8.5 Monthly plan. On each Billing Date one charge is taken: the Base Fee for the month ahead plus the Usage Fee for the period just ended.",
        "8.6 Annual plan. The Base Fee is charged for 12 months in advance; on each monthly Billing Date only the Usage Fee for the period just ended is charged (nothing if Spend was zero). Renewal is charged on the anniversary; we email the billing address 14 and 3 days before.",
        "8.7 How the Usage Fee is computed. We compute it from the Spend Apple reports as of 00:00 UTC on the Billing Date. Spend Apple reports later for that period, or restates, doesn't change the charge, with one exception: if Apple credits you for invalid traffic on Spend we billed, send us Apple's credit notice within 30 days and we credit the Usage Fee on the credited amount. If Apple's API is unavailable when we compute, we charge the Base Fee on the Billing Date and the Usage Fee as soon as the data is available, never later than the next Billing Date.",
        "8.8 Authorization. We show the applicable charges and billing start date before you authorize payment. By subscribing and saving a payment method for recurring billing, you authorize the Base Fee and accrued Usage Fees to be charged to that payment method on each Billing Date. Uncollected amounts remain payable.",
        "8.9 Switching. A switch from monthly to annual starts on your next Billing Date. We show the new Base Fee and Usage Fee rate before you confirm. You can undo the switch before it takes effect. A switch from annual to monthly takes effect at the end of the paid year at the rates you accepted for the switch. We continue to apply section 8.12 at the agreed rates for the plan selected.",
        '8.10 Failed payments. If a charge fails, the subscription becomes Past due: access continues, the Service shows a banner, we email you, and the charge is retried several times over a grace period of 14 days. No late fees; Usage Fees keep accruing. A successful payment at any point restores Active. If the grace period ends unpaid, the Workspace becomes Inactive: the product sits behind a paywall, your data and settings are kept (section 9.6), and reactivating charges the unpaid Base Fee and Usage Fees first. Update your card in the customer portal ("Update card" in Subscription settings).',
        "8.11 Start of paid billing. The paid subscription begins on the billing start date you accept at checkout or in your Enterprise Order.",
        "8.12 Price lock. Your agreed Base Fee and Usage Fee percentage stay the same for as long as you keep paying for the same subscription without interruption, including renewals. A failed payment does not break continuity if you settle it within the applicable grace period. Giving notice of cancellation does not end the price lock while the paid subscription remains in effect. If you choose to change plans or billing periods, the rates you accept for the switch apply from its effective date. For Enterprise, the price lock applies to the recurring fees agreed in the Enterprise Order. Both parties may agree to a different rate in writing.",
        "8.13 New and restarted subscriptions. We may change the rates offered to new customers. If your subscription ends, a new subscription is offered at the rates available when you restart. Section 8.12 protects rates on continuously paid subscriptions.",
        "8.14 Referral discounts, where offered, are subject to the terms shown with the referral program.",
        "8.15 Sections 8.5–8.10 and 8.14 describe the Core Plan and apply to Enterprise only where the Enterprise Order expressly adopts them. Sections 8.11–8.13 apply to both plans. Section 8.3 applies to both plans unless the Enterprise Order expressly defines a different billing scope.",
      ],
    },
    {
      title: "9. Term, cancellation and termination",
      body: [
        '9.1 Your subscription continues until cancelled, subject to any term and renewal provisions in your Enterprise Order. The Owner or an Admin can cancel at any time in Subscription settings (or through the customer portal, or by emailing [hello@promobile.app](mailto:hello@promobile.app)). Unless these Terms or an Enterprise Order provide for earlier termination, cancellation takes effect at the end of the current paid period. Access continues until then and the final charge is the Usage Fee for the last period only. "Resume" undoes a cancellation before the period ends.',
        "9.2 We may suspend or end your access immediately if you materially breach these Terms, if a charge remains unpaid after the grace period, if a chargeback is raised (pending review), or if continuing would expose us or Apple to legal or security risk. Where practical we'll tell you first and give you a chance to fix it.",
        "9.3 We may end your subscription for any other reason, or discontinue the Service, on 30 days' email notice, subject to any applicable Enterprise Order. In that case we refund the unused prepaid Base Fee under the Refund Policy. Usage Fees accrued to the end date remain due.",
        "9.4 On the Core Plan, if the Service is unavailable because of us for more than 5 consecutive days in a billing period, we credit the Base Fee for those days against your next charge, on request. Apple-side outages and Apple pausing or suspending your campaigns or account aren't covered by this credit. For Enterprise, the Enterprise Uptime SLA governs availability credits.",
        "9.5 On termination we stop syncing and revoke our own API access; you should also revoke it in Apple Ads.",
        "9.6 After a subscription ends we keep Workspace data for up to 12 months for reactivation, then delete it. You can ask for an export or earlier deletion at any time before it is deleted, and we act on that request within 30 days. For personal data we process on your behalf, the DPA governs your choice of return or deletion and any instruction to retain data for reactivation. Billing records are kept as tax law requires.",
        "9.7 If we materially breach our obligations under the agreement, you may give written notice to [legal@promobile.app](mailto:legal@promobile.app) describing the breach. If it can reasonably be fixed, we have 30 calendar days from receipt to fix it. If we do not fix it by then, you may terminate the affected subscription or Enterprise Order by further written notice. If the breach cannot reasonably be fixed, your written notice may terminate the affected subscription or Order on receipt. We refund the unused prepaid Base Fee from the effective termination date and waive future Base Fees and early termination charges under sections 8.4–8.6 of the Refund Policy. Accrued Usage Fees remain due, subject to any corrections or refunds otherwise due. Independent termination rights under the DPA and Enterprise SLA remain available.",
      ],
    },
    {
      title: "10. Refunds",
      body: [
        "Refunds are governed by our Refund Policy ([promobile.app/legal/refunds](/legal/refunds)), which forms part of these Terms.",
      ],
    },
    {
      title: "11. Acceptable use",
      body: [
        "You won't: use the Service for an app or content that's unlawful or breaches the Apple Terms; generate or procure invalid traffic, installs, ratings or reviews; share your login or promobile-issued credentials; scrape, copy or resell App Insights data or any part of the Service; reverse-engineer the Service except where the law allows; probe, overload or bypass its security or rate limits; upload malware; or resell or provide the Service to third parties except to your own clients in the ordinary course of managing their Apple Ads Accounts under section 6.3.",
      ],
    },
    {
      title: "12. Intellectual property",
      body: [
        "12.1 The Service, App Insights, our documentation and trademarks belong to promobile and its licensors. We grant you a limited, non-exclusive, non-transferable licence to use the Service during your subscription under these Terms.",
        "12.2 You keep all rights in your apps, content and Customer Data (section 6.2). If you send us feedback, we may use it without obligation to you.",
        "12.3 We may use aggregated, irreversibly anonymized information to operate and improve the Service, conduct research and build or improve forecasting models in accordance with sections 5.7 and 6.2 and the DPA.",
      ],
    },
    {
      title: "13. Confidentiality",
      body: [
        "Each of us will protect the other's non-public information received under these Terms with at least reasonable care, use it only to perform these Terms, and disclose it only to people and contractors who need it and are bound by confidentiality, or where the law requires. This doesn't cover information that's public, already lawfully known, or independently developed. The obligation lasts 3 years after the subscription ends; for Apple Ads Data and credentials, indefinitely.",
      ],
    },
    {
      title: "14. Privacy",
      body: [
        "How we handle personal data is described in our [Privacy Policy](/legal/privacy) and, for Customer Data, in the DPA.",
      ],
    },
    {
      title: "15. Availability and service changes",
      body: [
        "15.1 The Enterprise Uptime SLA applies to every Enterprise subscription and governs the availability of covered services and maintenance notices. For the Core Plan, the availability commitment is set out in 9.4. We may run maintenance and try to announce it in advance.",
        "15.2 We may change, add or withdraw features. If we withdraw a feature you rely on, we'll tell Owners by email at least 30 days in advance where practical.",
        "15.3 The Service depends on Apple's API and on third-party integrations we don't control. We aren't responsible for their availability, accuracy, changes or retirement.",
      ],
    },
    {
      title: "16. Disclaimers",
      body: [
        "The Service is provided as is. We don't promise particular rankings, installs, costs per acquisition, revenue or other results; auction outcomes are Apple's. App Insights figures are estimates. Except as expressly stated in these Terms, we exclude all warranties to the extent the law allows.",
      ],
    },
    {
      title: "17. Limitation of liability",
      body: [
        "17.1 Neither of us is liable for indirect or consequential loss, lost profits, lost revenue or lost data. Amounts charged by Apple for advertising — including Spend resulting from bids, budgets, rules or actions configured in the Service — aren't recoverable from promobile and don't count as fees paid under 17.2.",
        "17.2 Subject to section 17.3, our total liability under these Terms in any 12-month period is capped at the higher of two amounts. One is $1,000. The other is the service fees you paid in the 12 months before the claim, including fees paid through our Billing Provider on our behalf. Section 17.1 excludes amounts paid to Apple for advertising. The cap does not reduce refunds of prepaid Base Fees, billing corrections or Enterprise SLA credits that we expressly owe.",
        "17.3 Nothing limits liability for fraud, wilful misconduct, death or personal injury, breach of section 13, your payment obligations, or anything that can't be limited by law.",
      ],
    },
    {
      title: "18. Indemnification",
      body: [
        "18.1 You'll defend and indemnify promobile against third-party claims, Apple penalties and losses arising from your apps, ad content, keywords, Customer Data, breach of the Apple Terms or of these Terms, or your use of the Service for a client.",
        "18.2 We'll defend and indemnify you against third-party claims that the Service, used as permitted, infringes their intellectual property; we may modify or replace the Service, or end your subscription with a pro-rata refund, to resolve such a claim.",
        "18.3 The indemnified party must notify promptly, let the other control the defence and cooperate reasonably.",
      ],
    },
    {
      title: "19. Governing law and disputes",
      body: [
        "19.1 These Terms are governed by the law of the Republic of Armenia. The payment transaction is additionally governed by our Billing Provider's buyer terms.",
        "19.2 Before starting proceedings, the complaining party emails [legal@promobile.app](mailto:legal@promobile.app) (or we email your Owner) describing the dispute; we both try in good faith to resolve it within 30 days.",
        "19.3 Disputes not resolved go to the competent courts of Yerevan, Armenia. Either party may seek injunctive relief in any competent court. If mandatory law of your country gives you the right to sue at home as a consumer, that right is unaffected.",
      ],
    },
    {
      title: "20. Changes to these Terms",
      body: [
        "We may update these Terms. We email Owners at least 30 days before material changes take effect. Other changes take effect when posted with a new date. Changes apply prospectively. If a material change reduces your rights and you give notice before it takes effect, you may end the subscription by its effective date and receive a refund of the unused prepaid Base Fee under sections 8.5 and 8.6 of the Refund Policy. Changes to these Terms do not alter the price lock or amend agreed commercial or SLA terms in a current Enterprise Order without both parties accepting the change in writing.",
      ],
    },
    {
      title: "21. General",
      body: [
        "These Terms and the documents incorporated under 1.2 are the entire agreement for the Service. Mandatory law and applicable mandatory data transfer clauses prevail where they apply. For processing personal data on your behalf, the DPA and any data protection terms agreed under it take precedence. Otherwise, the following order applies in case of conflict: the Enterprise Order for the terms it expressly addresses, the applicable Enterprise SLA for availability, the Refund Policy for refunds, these Terms, then the remaining incorporated documents. Both parties must accept amendments to an Enterprise Order in writing.",
        "If a clause is unenforceable, the rest stands. You may not assign these Terms without our consent; we may assign them to an affiliate or a successor of our business with notice. No waiver is implied from delay. Neither party is liable for delay caused by events beyond its reasonable control, including outages at Apple or our providers, subject to the specific rules for measuring availability in any applicable Enterprise SLA. Notices to you go to the Owner's email; notices to us to [legal@promobile.app](mailto:legal@promobile.app). You'll comply with export-control and sanctions laws and confirm you aren't a sanctioned person. Nothing creates a partnership or agency beyond the authorization in section 5. These Terms are in English; translations are for convenience only.",
      ],
    },
    {
      title: "22. Contact",
      body: [
        "MAS & Co LLC, Yerevan, Republic of Armenia · General and billing: [hello@promobile.app](mailto:hello@promobile.app) · Legal notices: [legal@promobile.app](mailto:legal@promobile.app) · Privacy: [privacy@promobile.app](mailto:privacy@promobile.app) · Media: [press@promobile.app](mailto:press@promobile.app)",
      ],
    },
  ],
};
