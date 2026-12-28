import type { LegalDoc } from "./types";

export const refunds: LegalDoc = {
  slug: "refunds",
  title: "Refund Policy",
  lede: "When and how you can get your money back.",
  updated: "Effective date: December 15, 2026",
  sections: [
    {
      title: "1. Scope",
      body: [
        "1.1 This Policy covers the Base Fee and the Usage Fee for the promobile Service. It forms part of our [Terms of Use](/legal/terms). Capitalized terms are defined there. An Enterprise Order controls any refund terms it expressly changes, subject to section 21 of the Terms.",
        "1.2 promobile is for business customers. If you nonetheless qualify as a consumer under mandatory law, your statutory rights aren't affected.",
        "1.3 Unless an Enterprise Order specifies another payment arrangement, our Billing Provider collects payments as merchant of record and authorized reseller. Its buyer terms govern the payment transaction. We decide refunds under this Policy and arrange payment. If a refund can't be paid to the original payment method, we pay it by bank transfer or apply it against future charges at your choice.",
        "1.4 promobile is not affiliated with or endorsed by Apple Inc.",
      ],
    },
    {
      title: "2. How billing works",
      body: [
        "Core Plan monthly: $149/mo + 2% of Spend. Core Plan annual: $1,490/yr + the same 2% of Spend, charged monthly. Your monthly Billing Date is the day of the month on which the paid subscription was activated (Terms 8.4). Each monthly Billing Date charges the Base Fee for the month ahead plus the Usage Fee for the period just ended (annual plan: Usage Fee only). Enterprise billing follows the Enterprise Order. We prorate Base Fees where this Policy, the Terms or the Enterprise Order provides for it.",
        "Free trials are offered at our discretion. The standard free trial is 30 days. We may agree to a longer free period, for example when you switch from another tool. Its length is confirmed to you in writing before it starts. No Base Fee or Usage Fee accrues during a free trial.",
      ],
    },
    {
      title: "3. Monthly subscription",
      body: [
        "3.1 A charged Core Plan monthly Base Fee is refundable only as provided in sections 7, 8 and 12.1, the Terms or applicable law.",
        "3.2 The Owner or an Admin can cancel any time in Subscription settings. Access continues to the end of the paid month; the final charge is the Usage Fee for that last period only.",
      ],
    },
    {
      title: "4. Annual subscription",
      body: [
        "4.1 On the Core Plan, you can request a full refund of the annual Base Fee within 14 days of an annual charge for a new subscription, a switch from monthly or a renewal. Usage Fees accrued through the effective refund date remain due and are settled separately. The refund ends the paid subscription, unless you choose to continue on a monthly subscription at the rate you accept for the switch. If the subscription ends, the Workspace becomes Inactive and section 8.13 of the Terms applies if you resubscribe. Each Workspace can use this refund once.",
        "4.2 After 14 days, voluntary cancellation of the Core Plan does not entitle you to a refund of the annual Base Fee. The exceptions under sections 7, 8 and 12.1, the Terms and applicable law still apply. You can switch to monthly instead, effective at the end of the paid year. We email you 14 and 3 days before each renewal.",
      ],
    },
    {
      title: "5. Usage Fee",
      body: [
        "5.1 Spend is defined in Terms 8.3. On the Core Plan, we charge 2% of all ad spend Apple Ads reports for the connected accounts and campaign groups within the access you grant during an active paid connection. The calculation includes manual campaigns, campaigns without automation and read-only connections. Restrict access in Apple Ads to exclude a campaign group. The Enterprise Order states the applicable rate and any agreed change to billing scope.",
        "5.2 We compute the Usage Fee from the Spend Apple reports as of 00:00 UTC on the Billing Date. Later reports or restatements by Apple don't change the charge, except that if Apple credits you for invalid traffic on Spend we billed, send us Apple's credit notice within 30 days and we credit the Usage Fee on the credited amount.",
        "5.3 If you believe a Usage Fee doesn't match Apple's data as of the Billing Date, tell us within 30 days of the charge and point us to your Apple Ads reports; if we got it wrong, we refund the difference under section 7. After 30 days the computation is treated as accepted.",
      ],
    },
    {
      title: "6. Payment authorization",
      body: [
        "Before you authorize payment, we show the charges and billing start date under sections 8.8 and 8.11 of the Terms.",
      ],
    },
    {
      title: "7. Billing errors",
      body: [
        "Duplicate charges, charges of the wrong amount, and charges taken after the paid period of a cancelled subscription has ended — other than the final Usage Fee in 3.2 — are refunded in full, including any tax charged on them. Report them within 30 days of the charge.",
      ],
    },
    {
      title: "8. Service issues and early termination",
      body: [
        "8.1 Automation defects. If, because of a defect in promobile, a rule ran contrary to its configuration or failed to run when its conditions were met, tell us within 30 days with the rule name and dates. We review the Activity log with you and share it. If we confirm the defect, we refund the Usage Fee on the affected Spend and may credit more at our discretion, up to the liability cap in the Terms (the greater of fees paid in the preceding 12 months and $1,000). Ad spend itself is billed by Apple and isn't reimbursed by us; Spend from rules that ran as you configured them is yours.",
        "8.2 Downtime. Terms 9.4 governs the Core Plan credit. The Enterprise Uptime SLA governs all Enterprise availability credits and claim deadlines.",
        "8.3 Termination by promobile. If we end your subscription under Terms 9.3 or discontinue the Service, we refund the unused portion of the prepaid Base Fee. No separate refund request is required. Usage Fees accrued to the effective end date remain due, subject to any corrections.",
        "8.4 Refund when promobile materially breaches the agreement. If you terminate the affected subscription or Order because we materially breached our obligations, and you follow the notice and cure procedure in Terms 9.7, we refund the prepaid Base Fee for the unused service period. We waive future Base Fees and early termination charges. The 14-day window and one-refund limit in section 4.1 apply only to the separate voluntary annual refund. The same unused-period refund applies when the DPA or Enterprise SLA independently gives you a right to terminate with a refund. Accrued Usage Fees remain due, subject to any corrections or refunds otherwise due.",
        "8.5 Calculation. The refund is based on the Base Fee actually paid after discounts. For an annual Core Plan, each subscription month represents one twelfth of that annual fee, or $1,490 ÷ 12 at the standard price. We refund the applicable share for each full unused month and a daily share of any unused part of a month, measured against the number of days in that subscription month. Month boundaries use the day number of the start date, or the last day in a month without that number. A day counts as unused if it starts at or after the effective time of termination, measured in UTC. We round once to cents at the end. For example, if the subscription ends exactly after five full months at the standard annual price, the remaining seven months are worth $869.17. For a monthly plan, the refund is based on the unused days of the paid month. For Enterprise, the same method applies to the actual prepaid Base Fee and covered term, subject to the Enterprise Order. The calculation excludes Apple ad spend and separately accrued Usage Fees. We adjust applicable taxes with the corresponding refund.",
        "8.6 Payment. We issue refunds under 8.3, 8.4 and 12.1 within 30 calendar days after termination takes effect. If the original payment method is unavailable, we promptly request any details needed to pay under 1.3. The time awaiting those details does not count toward the deadline. The final statement shows the refund and any accrued Usage Fee separately.",
      ],
    },
    {
      title: "9. What's not refundable",
      body: [
        "Partial periods and unused time after ordinary cancellation, subject to the express exceptions in this Policy, the Terms, the DPA, your Enterprise Order, an applicable SLA and mandatory law.",
        "The final Usage Fee at cancellation, unless it's wrong (section 7) or caused by our defect (8.1).",
        "Your Apple Ads budget: Apple bills it to your Apple Ads payment method; we never hold or advance it. Apple invoice disputes go to Apple; we supply campaign records on request.",
        "Referral credits, where offered, under their separate terms.",
        "Taxes are refunded together with any refunded amount. Tax-only corrections (for example a tax ID you didn't enter at checkout) are handled by our Billing Provider under its buyer terms.",
      ],
    },
    {
      title: "10. How to request a refund",
      body: [
        "10.1 Email [hello@promobile.app](mailto:hello@promobile.app) from the email of the Workspace Owner or an Admin, with the Workspace name and invoice number. We reply within 3 business days.",
        "10.2 The specific request windows in sections 4, 5, 7 and 8 apply. Refunds under 8.3, 8.4 and 12.1 are available regardless of how long ago the original payment was made. For SLA credits, use the deadline in the SLA. Mandatory legal rights remain available.",
        "10.3 Approved refunds are issued to the original payment method where possible, or by the alternative method in 1.3. Section 8.6 governs qualifying termination refunds. Other approved refunds typically take 5–10 business days after approval, depending on your bank and payment method. We refund the applicable amount charged. Exchange-rate differences aren't compensated.",
      ],
    },
    {
      title: "11. Chargebacks",
      body: [
        "11.1 Contact us before disputing a charge with your bank. Check the statement descriptor first — it's our Billing Provider's, not ours.",
        "11.2 A chargeback makes the Workspace Inactive immediately, pending review. Automations stop; your campaigns keep running in Apple Ads; nothing is deleted. If the dispute is resolved in your favor, or concerned a charge we would have refunded under section 7, we reinstate the Workspace at your existing rate and the price lock in the Terms is unaffected.",
        "11.3 Our Billing Provider's buyer terms may charge a fee for disputes found to be without merit. We add no fees of our own.",
        "11.4 We reinstate the Workspace once the dispute is resolved and the disputed charge, if upheld, is paid.",
      ],
    },
    {
      title: "12. Changes to this Policy; contact",
      body: [
        "12.1 We announce material changes by email at least 30 days before they take effect. A change doesn't apply to charges made or Spend accrued before its effective date. If a change reduces your rights and you give notice of cancellation before it takes effect, you may end your subscription no later than the effective date of the change. We refund the unused prepaid Base Fee under sections 8.5 and 8.6. Changes to a current Enterprise Order require written acceptance by both parties.",
        "12.2 This Policy is written in English; the English version prevails.",
        "12.3 Contact: [hello@promobile.app](mailto:hello@promobile.app) · MAS & Co LLC, Yerevan, Republic of Armenia.",
      ],
    },
  ],
};
