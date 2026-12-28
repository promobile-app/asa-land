import type { LegalDoc } from "./types";

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  lede: "What data we collect, why we collect it and how you can control it.",
  updated: "Effective date: December 15, 2026",
  sections: [
    {
      title: "1. Who we are and what this Policy covers",
      body: [
        `1.1 promobile is built by MAS & Co LLC, Yerevan, Republic of Armenia ("we", "us"). promobile is an Apple Ads automation tool: a management and automation layer on top of your own Apple Ads account, working through Apple's official API. promobile is not affiliated with or endorsed by Apple Inc.`,
        '1.2 This Policy covers the website promobile.app (the "Website"), the promobile platform (the "Service", as defined in our [Terms](/legal/terms)) and our communications with you. Cookies are covered by our Cookie Policy ([promobile.app/legal/cookies](/legal/cookies)). The Service is for business use only.',
        '1.3 We act as controller for data about website visitors, account holders, Workspace members, billing contacts and your use of the Website and Service ("Account and Usage Data"). We process personal data in Apple Ads Data and Integration Data ("Customer Data") on your behalf and on your documented instructions. If you are a controller, we act as your processor. If you act on behalf of another controller, we act as your sub-processor. The standard DPA at [promobile.app/legal/dpa](/legal/dpa) applies regardless of plan and takes precedence on processing personal data on your behalf.',
      ],
    },
    {
      title: "2. Information we collect",
      body: [
        "2.1 Website visitors. When you book a demo, request a trial or contact us: typically name, work email, company, app link and message. The demo workspace uses sample data and needs no signup.",
        "2.2 Account and Workspace. Name, work email, password (stored only as a salted hash), timezone, role (Owner, Admin, Member or Viewer), app assignments, and the emails of people you invite (invitations expire in 7 days). Where we offer sign-in through a third-party identity provider, we receive the identifiers it shares.",
        "2.3 Billing. Payments are handled by our Billing Provider (defined in our Terms), our merchant of record, unless your Enterprise Order specifies a different arrangement. At checkout it collects your billing name and address, company name and tax ID where applicable, and card details. We pass it your name, email, plan and billed usage. We store subscription status, billing email, the card's last 4 digits and expiry, invoice references and the Spend used to compute the Usage Fee. We never receive full card numbers.",
        "2.4 Apple Ads access data. Depending on how you connect: the fact that you invited our service user connect@promobile.app with an API role; API credentials you generated yourself; or, where we offer Apple’s authorization flow, the access token and account identifiers Apple returns for the access level you selected. All are encrypted at rest. We never receive your Apple ID password.",
        "2.5 Apple Ads Data. Once connected, we sync every organization and campaign group visible through the access you granted: campaigns, ad groups, keywords, negatives, search terms, Custom Product Page assignments, performance metrics and change history — structure first, then 90 days of reports, then continuously. This is business data about campaigns, aggregated by Apple; it contains no names, device IDs or other identifiers of App Store users.",
        "2.6 Integration Data. If you connect a measurement partner, subscription-analytics provider, App Store Connect or your own backend, we receive the events you configure (installs, trials, purchases, renewals, refunds) with bundle ID, timestamp, transaction ID and optional revenue and attribution IDs. These come from your own products and providers and may contain end-user identifiers such as provider user IDs, IDFV/IDFA or country. We process personal data in those events on your behalf under the DPA. You're responsible for a lawful basis, for end-user disclosures and, where events contain device identifiers, for the App Tracking Transparency permission Apple's terms require before those identifiers are used for attribution. Don't send us identifiers you aren't allowed to use. Tokens, keys and webhook secrets are stored encrypted.",
        "2.7 Support and communications. Messages you send through the in-app messenger (run by Intercom), by email or other channels we offer, with timestamps.",
        "2.8 Usage and device data. Server, security and error logs (IP address, browser, timestamps, URLs), in-app analytics only where you've consented in the cookie banner, and the Activity log of every change in your Workspace (including actions by rules). The Service keeps you signed in with an authentication token stored in your browser and remembers your cookie choice (cc_cookie).",
        "2.9 Notification endpoints. Email recipient lists, Slack incoming-webhook URLs and custom webhook URLs you enter, plus the secret we generate for each webhook.",
        "2.10 Data we receive from others. If a Workspace Owner or Admin invites you, adds your email as a report recipient or names you as billing contact, we receive your name and email from that Workspace. The first email we send you links to this Policy. If you don't want to hear from us, tell us or the person who added you and we'll stop.",
        "2.11 What we don't collect. Your Apple ID password, full card numbers, government IDs or special categories of personal data (health, biometrics and the like).",
        "2.12 Business contacts we reach out to. We may contact people whose role suggests promobile could be relevant to their business. For this we collect name, work email, job title, company and company website from public business sources: company websites, professional networks and B2B contact data providers. We record where each contact came from and tell you on request.",
      ],
    },
    {
      title: "3. How we use information",
      body: [
        "3.1 We use Account and Usage Data to: (a) respond to demo requests, trial requests and messages, and decide which teams we onboard; (b) create and secure your account and Workspace, authenticate you, enforce roles and app assignments, and provide support; (c) bill you through our Billing Provider, compute the Usage Fee from Spend, and handle failed payments, refunds and disputes; (d) send service emails (invitations, trial and renewal reminders, security alerts, scheduled reports) and, with consent where required, product news; (e) monitor, debug, secure and improve the Website and Service, including detecting fraud, abuse and payment risk; (f) produce aggregated, de-identified statistics that identify neither you, your apps nor your campaigns; (g) comply with law and establish or defend legal claims; (h) contact businesses by email about promobile where we believe it is relevant to the recipient's professional role.",
        "3.2 We process Customer Data to provide and support the Service, carry out our obligations under the agreement and comply with law. This includes syncing your Apple Ads account, reporting, running the rules and goals you configure, matching integration events to campaigns and sending notifications you set up. Where permitted by the DPA, the Apple Terms and applicable law, we may produce aggregated and irreversibly anonymized information for service improvement, research and forecasting. We do not use Customer Personal Data to train our AI models. We do not combine Customer Data with third-party data to track individuals or devices or share it with other customers. We treat Apple Ads reporting data as confidential and handle it under section 5.7 of the Terms.",
      ],
    },
    {
      title: "4. Legal bases",
      body: [
        "4.1 Under the GDPR and UK GDPR we rely on:",
        {
          columns: "2fr 3fr",
          head: ["Purpose (section 3.1)", "Legal basis"],
          rows: [
            [
              "(b), (c), service emails under (d)",
              "Performance of our contract with you, or steps at your request before entering one",
            ],
            [
              "(a), (e), (f), legal claims under (g)",
              "Our legitimate interests in running, securing and improving a business tool and defending our rights, balanced against yours",
            ],
            [
              "Analytics cookies, product news under (d)",
              "Your consent, which you can withdraw at any time",
            ],
            [
              "Tax records, lawful requests under (g)",
              "Legal obligation",
            ],
            [
              "(h)",
              "Our legitimate interest in offering a business tool to professionals it is relevant to. Where local law requires prior consent for business emails, we obtain it or don't send",
            ],
          ],
        },
        "4.2 For personal data in Customer Data (3.2), you or the controller on whose behalf you act determine the legal basis. We process the data on documented instructions under the DPA.",
        "4.3 Under Armenia's Law on Personal Data Protection we process on the basis of your consent (recorded and withdrawable at any time), or where processing is needed to perform a contract with you or is provided by law.",
        "4.4 Account and billing data are contractual requirements; without them we can't open a Workspace or bill you. Everything else is optional.",
      ],
    },
    {
      title: "5. How we share information",
      body: [
        "5.1 We provide business customers with information about the sub-processors that handle personal data on their behalf under the DPA. Customers can request the list applicable to their Service, including locations and relevant transfer safeguards, at [privacy@promobile.app](mailto:privacy@promobile.app). We notify Workspace Owners at least 10 business days before giving a new or replacement sub-processor access to that data. You may object under the DPA. The table below also describes providers we use for activities for which we act as controller.",
        {
          columns: "1fr 1.8fr 1.4fr",
          head: ["Recipient", "Purpose", "Role and location"],
          rows: [
            [
              "Our Billing Provider (defined in our Terms)",
              "Checkout, payment processing, invoicing, tax calculation and collection, subscription billing, refunds and disputes, customer portal. Data: name, email, billing address, company and tax ID, payment details entered at checkout (collected directly by it), order and subscription identifiers, plan, billed usage, IP and device data at checkout",
              "Independent controller acting as merchant of record and authorized reseller. Its buyer terms and privacy policy apply to the purchase. United States and other countries",
            ],
            [
              "Amazon Web Services",
              "Hosting, storage and backups of data in section 2",
              "Processor or sub-processor according to our role. Primary region Stockholm, Sweden (EU)",
            ],
            [
              "Intercom",
              "Support messenger (name, email, Workspace, chat content, device metadata) — loads only when you open the chat",
              "Processor, United States. See the sub-processor list where it handles Customer Data on our behalf",
            ],
            [
              "Google (Tag Manager, Analytics 4)",
              "Platform usage analytics (pseudonymous IDs, pages viewed, device, approximate location), only after your consent in the cookie banner; ad-personalization features off",
              "Processor, United States",
            ],
            [
              "Google Workspace",
              "Our mailboxes: email you send to hello@, privacy@, legal@ and press@",
              "Processor, EU/United States",
            ],
            [
              "Our email outreach provider",
              "Sending outreach emails and tracking replies (name, work email, company, email content and engagement)",
              "Processor. See section 6 for international transfer safeguards",
            ],
          ],
        },
        "5.2 Apple Inc. We read data from and send instructions to Apple through the Apple Ads API under the authorization you granted. Where we offer Apple’s authorization flow, Apple handles your sign-in and shares with us an access token and the account identifiers needed to act at the access level you selected. Apple is an independent controller of what it collects through Apple Ads, under its own terms and privacy policy ([apple.com/legal/privacy](https://apple.com/legal/privacy)): it may use account details, ad content, campaign settings and usage data to operate and improve Apple Ads, including to train machine-learning models, and may keep those records after you stop using Apple Ads. We may share your business contact details and the scope of your authorization with Apple so it can verify that promobile is authorized to act on your account.",
        "5.3 Integrations you connect. At your direction we pull data from, or receive data sent by, measurement partners, subscription-analytics providers, App Store Connect and your own backend, under each provider's terms; you're responsible for authorizing that sharing.",
        "5.4 Destinations you choose. At your direction we send reports and alerts to the email addresses, Slack webhook and custom webhook endpoints you configure and, where available, expose your Workspace data to a third-party AI assistant you connect through an MCP-compatible connection. That destination's terms then apply.",
        "5.5 Legal and corporate. We may disclose data to comply with law or a lawful request from a public authority, to enforce our Terms, to protect the rights and safety of promobile, our customers or others, and to a successor in a merger or asset sale, who'll be bound by this Policy.",
        "5.6 What we don't do. We don't sell personal information and don't share it for cross-context behavioral advertising. We run no advertising or remarketing pixels on the Website or the Service.",
      ],
    },
    {
      title: "6. International transfers",
      body: [
        "6.1 We're based in Armenia; our team works remotely from Armenia and other countries inside and outside the EEA. Data is stored with Amazon Web Services in Stockholm, Sweden, and may be accessed by our team from those countries.",
        "6.2 Where a transfer requires safeguards, we use a mechanism available for that transfer under applicable law. That may be an adequacy decision, applicable standard contractual clauses, the UK International Data Transfer Addendum or another approved safeguard. The DPA governs transfers of personal data we process on your behalf. You can contact [privacy@promobile.app](mailto:privacy@promobile.app) for information about the safeguards for a particular transfer and request a copy of the applicable terms, subject to lawful redactions.",
        "6.3 Under Armenian law, transfers abroad are permitted to countries with adequate protection, with your consent, or where they follow from documented processing purposes, as ours do; where required, we seek permission from the Personal Data Protection Agency.",
      ],
    },
    {
      title: "7. Retention",
      body: [
        {
          columns: "2fr 3fr",
          head: ["Category", "How long we keep it"],
          rows: [
            [
              "Website form submissions (demo, trial request, contact)",
              "24 months from last contact",
            ],
            [
              "Business contact data (2.12)",
              "12 months from last contact if there's no reply. Opt-out records: kept indefinitely (email only) so we don't contact you again",
            ],
            [
              "Account and Workspace data",
              "Life of the account + 12 months, subject to the separate rule below for personal data processed on your behalf",
            ],
            [
              "Customer Data and Workspace settings after your subscription ends",
              "Up to 12 months for reactivation, then deleted. For personal data processed on your behalf, you may choose return or deletion under the DPA. Retention for reactivation requires a documented instruction",
            ],
            [
              "Apple tokens and API credentials",
              "Deleted immediately on revocation, unlink or account deletion",
            ],
            [
              "Billing and tax records",
              "Up to 7 years as tax law requires; card details are held by our Billing Provider under its own policy",
            ],
            [
              "Support conversations",
              "24 months",
            ],
            [
              "Server and security logs",
              "12 months",
            ],
            [
              "Marketing consent records",
              "Until withdrawn + 3 years",
            ],
            [
              "Aggregated, de-identified statistics",
              "Indefinitely (no personal data)",
            ],
          ],
        },
        "7.1 If you revoke access in Apple Ads or unlink an account in promobile Settings, syncing stops. Collected history is handled under the retention periods above and any return or deletion instruction under the DPA. Backups are purged within 35 days of deletion. Deleting your promobile account doesn't delete data held by Apple, your integration providers or our Billing Provider under their own policies.",
      ],
    },
    {
      title: "8. Security",
      body: [
        "8.1 We use TLS in transit; encryption at rest for tokens, keys and secrets; role-based access scoped by role and app; least-privilege access for staff and contractors bound by confidentiality; separated development and production environments; and an Activity log of every change.",
        "8.2 If we become aware of a personal data breach affecting your data, we notify you without undue delay, so you can meet your own obligations, including to Apple. As controller we notify the supervisory authority within 72 hours where required, and follow Armenian rules on announcing leaks and reporting them to the Police and the Personal Data Protection Agency.",
        "8.3 Your part: keep your password and any API credentials you generate confidential, and revoke our access when you no longer want it — in Apple Ads under Account Settings → API → Revoke Access, and in promobile under Settings → Apple accounts. Revocation invalidates our access immediately.",
      ],
    },
    {
      title: "9. Your rights and how to exercise them",
      body: [
        "9.1 Depending on where you live, you may have the right to access your personal data, correct it, delete it, restrict or object to its processing, receive it in a portable format, withdraw consent (without affecting earlier processing) and complain to a supervisory authority.",
        "9.2 Email [privacy@promobile.app](mailto:privacy@promobile.app) from the address on your account, or use the settings in the Service. We may ask for information to verify it's you. We respond within 1 month (up to 3 months for complex requests; we'll tell you if so). We won't discriminate against you for exercising a right.",
        "9.3 Workspace members. We're the controller of your account data even if someone else owns the Workspace, so write to us directly. Some data can't be removed while the Workspace exists (for example your name on Activity-log entries, which the Owner needs for their records); we'll tell you what we can do and involve the Owner where needed.",
        "9.4 End users of your apps. If you're an end user of an app whose developer uses promobile, we have no direct relationship with you; please contact that developer. We forward any request we receive.",
        "9.5 Outreach. If we emailed you and you don't want to hear from us, use the unsubscribe link in the email or write to [privacy@promobile.app](mailto:privacy@promobile.app). We stop immediately and delete your contact data except the email we keep on our do-not-contact list.",
      ],
    },
    {
      title: "10. Region-specific notices",
      body: [
        "10.1 EEA, UK and Switzerland. The GDPR, UK GDPR and Swiss FADP apply to users there. For privacy matters, contact [privacy@promobile.app](mailto:privacy@promobile.app). You may complain to the supervisory authority where you live or work, to the UK Information Commissioner's Office ([ico.org.uk](https://ico.org.uk)) or to the Swiss Federal Data Protection and Information Commissioner.",
        "10.2 Armenia. Processing is governed by the Law on Personal Data Protection. The authorized body is the Personal Data Protection Agency of the Ministry of Justice of the Republic of Armenia ([pdpa.am](https://pdpa.am)). We process no biometric or special-category data, so no registration with the Agency is required. Your rights include access, rectification, blocking, erasure and withdrawal of consent, and you may complain to the Agency.",
        "10.3 United States, including California. We're a business-to-business service below the thresholds of the California Consumer Privacy Act and similar state laws. In the past 12 months we've collected the categories in section 2 (identifiers, commercial information, internet activity, professional information and, for integration events processed for customers, device identifiers), used them for the purposes in section 3 and kept them for the periods in section 7. We don't sell or share personal information. You may request access, correction, deletion or a copy of your data, appeal a refusal and authorize an agent to act for you; write to [privacy@promobile.app](mailto:privacy@promobile.app) and we verify the request as in section 9.",
        "10.4 Other jurisdictions. If your local law grants rights not described here, contact us and we'll honor them to the extent the law applies.",
      ],
    },
    {
      title: "11. Children",
      body: [
        "The Service is a business tool for people 18 or older. We don't knowingly collect personal data from anyone under 18; if you think a minor has given us data, tell us and we'll delete it.",
      ],
    },
    {
      title: "12. Automated decision-making",
      body: [
        "Our rules and goal-based optimization change bids, budgets, keywords and campaign statuses in your Apple Ads account within the conditions, limits and access you set. They act on campaign metrics, not on people, and have no legal or similarly significant effect on any individual. Automated fraud, abuse and payment-risk checks (for example after a chargeback) can restrict an account, but a person reviews every such action and you can contest it through support.",
      ],
    },
    {
      title: "13. Third-party sites and services",
      body: [
        "The Service links to and works with services we don't operate: Apple Ads and App Store Connect, measurement and analytics providers, Slack, the AI assistants you connect, our Billing Provider's checkout and portal, and our Telegram channel. Their privacy policies govern what they do with your data.",
      ],
    },
    {
      title: "14. Changes to this Policy",
      body: [
        "We post changes here with a new effective date and, for material changes, email Workspace Owners at least 30 days before they take effect. Changes don't apply retroactively. This Policy is written in English; if we provide translations, the English version prevails.",
      ],
    },
    {
      title: "15. Contact",
      body: [
        "Privacy: [privacy@promobile.app](mailto:privacy@promobile.app) · Legal notices: [legal@promobile.app](mailto:legal@promobile.app) · General: [hello@promobile.app](mailto:hello@promobile.app) · Media: [press@promobile.app](mailto:press@promobile.app) · Post: MAS & Co LLC, Yerevan, Republic of Armenia. No data protection officer is required; the privacy contact handles all privacy matters.",
      ],
    },
  ],
};
