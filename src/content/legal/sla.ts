import type { LegalDoc } from "./types";

export const sla: LegalDoc = {
  slug: "sla",
  title: "Enterprise Uptime SLA",
  lede: "The availability we agree with Enterprise customers and the credits behind it.",
  muted: true,
  updated: "Effective date: December 15, 2026",
  sections: [
    {
      title: "1. Coverage and commitment",
      body: [
        "1.1 This SLA forms part of every Enterprise subscription and applies from the start of paid Enterprise service. Each Enterprise Order states the agreed monthly availability target as a percentage, the services it covers and the service credits that apply below the target. The version attached to the Enterprise Order applies for the term stated in that Order.",
        "1.2 The Service is unavailable when an outage in systems operated by or for promobile prevents authorized users in a covered Workspace from signing in, accessing core campaign management or submitting valid changes. For an Enterprise Order covering automation, inability to execute all otherwise eligible configured actions counts when it results from such an outage. An isolated error or delayed report counts only if it meets this definition.",
        "1.3 The SLA covers availability of the platform. Advertising outcomes and integration performance remain governed by the Terms.",
      ],
    },
    {
      title: "2. Measurement",
      body: [
        "2.1 Availability is measured per affected Workspace over each calendar month in UTC. Monthly availability equals 100 × (eligible minutes minus unavailable minutes) ÷ eligible minutes. Eligible minutes are the minutes of active coverage after subtracting exclusions in section 3. Count overlapping outage minutes once. If there are no eligible minutes, there is no credit for that month.",
        "2.2 promobile uses monitoring records, incident logs and reliable evidence supplied by the Customer. Known outage time counts even if the Customer did not file an incident report at the time. On request, promobile provides the relevant calculation and explains exclusions.",
      ],
    },
    {
      title: "3. Exclusions",
      body: [
        "3.1 Scheduled maintenance announced at least 48 hours in advance is excluded for up to four hours in a calendar month. Separate maintenance specifically requested by the Customer is also excluded.",
        "3.2 Exclusions also cover outages caused by Apple or a customer-selected integration, loss of Apple authorization, the Customer's configuration or network, lawful suspension under the Terms, and events outside reasonable control. An exclusion applies only to the time directly attributable to the excluded cause. Failure of hosting or another supplier selected by promobile for the core platform is not excluded solely because a supplier caused it.",
        "3.3 The SLA covers production features within the Enterprise subscription. A separately identified test feature is covered if the Enterprise Order lists it as a covered feature.",
      ],
    },
    {
      title: "4. Credits",
      body: [
        "The Enterprise Order states the availability bands that qualify for service credits and the amount or rate of each credit.",
        "4.1 For an annual prepaid Base Fee, the monthly credit base is one twelfth of the actual annual Base Fee. Use the share of the fee attributable to the affected Workspace, as specified in the Order, and prorate for partial months of coverage. If the Order has no fixed Base Fee or a shared fee across Workspaces, the Order must define the basis for credits. Credits exclude Apple spend, Usage Fees, taxes and one-time charges.",
        "4.2 This SLA governs Enterprise availability credits. The Enterprise Order states the maximum monthly credit. promobile applies approved credits to the next invoice that can use them. If the subscription ends before a credit can be used, promobile pays the unused approved credit within 30 days after the later of termination and approval. If a refund and credit cover the same fee and period, promobile deducts any credit it has already issued for that fee and period.",
      ],
    },
    {
      title: "5. How to claim",
      body: [
        "Email [hello@promobile.app](mailto:hello@promobile.app) within 30 calendar days after the end of the affected month with your Workspace and the incident dates or approximate times. promobile acknowledges the request within three business days and provides its determination or a timeline for further review within 15 business days. Business days exclude weekends and public holidays in Armenia.",
      ],
    },
    {
      title: "6. Extended or repeated outages",
      body: [
        "If a qualifying outage exceeds five consecutive days, or if the repeated outage threshold and frequency stated in the Enterprise Order are met, the Customer may terminate the affected Enterprise Order by written notice to [legal@promobile.app](mailto:legal@promobile.app). The Customer may send notice while a qualifying outage continues or within 30 calendar days after its end or after the last month needed to meet the repeated outage condition. Termination is effective on receipt. promobile refunds the unused prepaid Base Fee under the Refund Policy and waives future Base Fees and early termination charges for the affected Order. Accrued Usage Fees remain due, subject to any applicable correction. This right is separate from the general material breach procedure in the Terms.",
      ],
    },
    {
      title: "7. Precedence and amendments",
      body: [
        "The Enterprise Order sets the availability target, credit amounts, covered services and any repeated outage conditions. This SLA takes precedence over general availability terms. The agreement’s independent rights for material breach, data protection and mandatory legal remedies remain available. Reductions in contracted coverage or credits during the current term require both parties’ written acceptance.",
      ],
    },
  ],
};
