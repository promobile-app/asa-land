import type { LegalDoc } from "./types";

export const dpa: LegalDoc = {
  slug: "dpa",
  title: "Data Processing Addendum",
  lede: "How we process personal data on your behalf.",
  muted: true,
  updated: "Effective date: December 15, 2026",
  sections: [
    {
      title: "1. Parties and scope",
      body: [
        `1.1 This Data Processing Addendum ("DPA") forms part of the agreement for the promobile Service between MAS & Co LLC, Yerevan, Armenia ("promobile"), and the business customer identified in the account or Order ("Customer"). It applies when promobile processes personal data in Customer Data on the Customer's behalf ("Customer Personal Data"). It applies to the Core Plan and Enterprise.`,
        "1.2 The Customer is the controller and promobile is its processor. If the Customer acts as a processor, the Customer is responsible for obtaining the controller's authorization and relaying its lawful instructions. In that case promobile acts as a sub-processor. The [Privacy Policy](/legal/privacy) describes separate processing for which promobile is an independent controller.",
        "1.3 The parties comply with the data protection laws applicable to their respective processing, including the EU GDPR, UK GDPR and Swiss FADP where applicable. Mandatory transfer terms take precedence where they apply. This DPA controls conflicts about the processing of Customer Personal Data. An Enterprise Order may supplement this DPA consistently with applicable law.",
      ],
    },
    {
      title: "2. Customer instructions and responsibilities",
      body: [
        "2.1 promobile processes Customer Personal Data only on the Customer's documented instructions, including for transfers. The agreement, authorized Workspace settings, connections and requests are instructions to the extent they concern the Service. Schedule A describes the processing. If law requires processing outside those instructions, promobile informs the Customer of the legal requirement before processing unless the law prohibits notice. promobile informs the Customer immediately if it considers an instruction to infringe applicable data protection law and may pause the affected processing pending clarification.",
        "2.2 promobile processes Customer Personal Data to provide and support the Service as instructed under section 2.1. promobile does not sell Customer Personal Data, use it for its own advertising or train its models on it. Where authorized by the Customer's documented instructions, the Apple Terms and applicable law, promobile may aggregate and irreversibly anonymize data. It may use the resulting anonymous information to improve the Service, conduct research and build or improve forecasting models. Apple Ads confidentiality restrictions continue to apply.",
        "2.3 The Customer is responsible for the lawfulness of its instructions, its notices and permissions, and the data it sends. The Customer uses the Service to process only the data necessary for the configured features and does not send special-category personal data, government identifiers or full card details. The Customer controls Workspace access and the connections it authorizes.",
        "2.4 promobile sends data to Apple, customer-selected integrations, notification endpoints and MCP-compatible assistants only within the relevant instructions and permissions. The Customer is responsible for arrangements with recipients it appoints directly. A provider that promobile engages to process Customer Personal Data on its behalf is governed by section 4.",
      ],
    },
    {
      title: "3. Security and confidentiality",
      body: [
        "3.1 promobile implements appropriate technical and organizational measures under applicable law, taking into account the nature of the processing and risks to individuals. Schedule B describes the measures. promobile may update the measures while maintaining the overall level of protection.",
        "3.2 promobile limits access to people who need it for their authorized duties and are subject to confidentiality obligations. Authorized personnel may process Customer Personal Data only as instructed or as required by applicable law.",
      ],
    },
    {
      title: "4. Sub-processors",
      body: [
        "4.1 Before engaging sub-processors for the Customer's personal data, promobile provides the Customer with the applicable written list privately. The Customer gives general written authorization to engage the sub-processors on that list and to add or replace them under section 4.2. The current list for the Customer's Service is available from [privacy@promobile.app](mailto:privacy@promobile.app). promobile requires written terms imposing materially equivalent data protection obligations and remains responsible to the Customer for performance of those obligations.",
        "4.2 promobile notifies the Workspace Owner by email at least 10 business days before giving a new or replacement sub-processor access. The Customer may object during that period on reasonable data protection grounds by writing to [privacy@promobile.app](mailto:privacy@promobile.app). promobile does not provide the objecting Customer's data to that sub-processor while a timely objection is unresolved.",
        "4.3 The parties seek a reasonable alternative. If they cannot agree within 30 calendar days of the objection, either may terminate the affected service without penalty. If the affected service cannot reasonably be separated from the subscription, the Customer may terminate the subscription. promobile refunds the prepaid Base Fee attributable to the unused affected service under the Refund Policy.",
      ],
    },
    {
      title: "5. Assistance and individual rights",
      body: [
        "5.1 Taking into account the nature of processing and the information available, promobile assists the Customer with requests to exercise data protection rights and with obligations relating to security, breach notification, impact assessments and prior consultation. The Customer can request assistance at [privacy@promobile.app](mailto:privacy@promobile.app). promobile promptly forwards requests it receives about Customer Personal Data and responds to the individual only on the Customer's instructions or as required by law.",
        "5.2 promobile makes available information necessary to demonstrate compliance with applicable processor obligations and allows and contributes to necessary audits, including inspections, by the Customer or its designated independent auditor. The parties first review available documentation. Ordinary audits take place on reasonable notice during business hours under confidentiality and safeguards for other customers. These arrangements do not limit audits required by law, a regulator or an incident that calls for prompt review.",
      ],
    },
    {
      title: "6. Personal data breaches",
      body: [
        "6.1 promobile notifies the Customer without undue delay after becoming aware of a personal data breach affecting Customer Personal Data. The notification includes available details about the nature and extent of the breach, likely consequences, mitigation and a contact. Information may be provided in phases as it becomes available.",
        "6.2 promobile takes reasonable steps to contain, investigate and remedy the incident and assists the Customer with any required notifications. The Customer handles notices to individuals and authorities for processing it controls, subject to each party's independent legal duties.",
      ],
    },
    {
      title: "7. International transfers",
      body: [
        "7.1 Schedule A describes the primary hosting location and known access locations. Before a restricted transfer, the parties put in place an applicable safeguard and document the parties, roles, destinations, data, security measures and transfer assessment where required. promobile imposes the relevant safeguards on onward transfers it makes.",
        "7.2 Where available for the transfer, the parties may execute the official clauses in Commission Implementing Decision (EU) 2021/914. Module 2 applies to controller-to-processor transfers and Module 3 to processor-to-sub-processor transfers. The parties complete the official annexes and selections, including the competent authority, governing law and courts. For general sub-processor authorization, the notice period is at least 10 business days. UK restricted transfers require the applicable ICO Addendum or another permitted instrument. Parties document Swiss adaptations where required. If that instrument is unavailable for the processing at issue, the parties use another lawful mechanism or suspend the affected transfer. This section sets the process for entering the transfer terms. The applicable terms and annexes must be completed before reliance on them.",
        "7.3 Where legally permitted, promobile notifies the Customer of a binding request from a public authority for Customer Personal Data, assesses its validity and limits any disclosure to what is legally required. Applicable transfer clauses may require additional steps.",
      ],
    },
    {
      title: "8. Return or deletion",
      body: [
        "8.1 At the end of the subscription, the Customer may direct promobile to return Customer Personal Data in a commonly used machine-readable format and delete copies, or to delete it. The Customer may give that instruction in the Service where available or by emailing [privacy@promobile.app](mailto:privacy@promobile.app). promobile implements the choice within 30 calendar days of termination or receipt of the instruction, whichever is later. To preserve the requested export, promobile holds the relevant data until it has provided the export.",
        "8.2 In the absence of a documented instruction to retain the data, promobile deletes it from active systems within 30 calendar days after termination. The Customer may instruct promobile to keep it for reactivation for up to 12 months after termination, subject to an earlier deletion request. During that period promobile stores and protects the data under this DPA and does not resume syncing or automation unless the Customer reactivates and authorizes the connection.",
        "8.3 Backup copies are purged within 35 days of deletion from active systems. Until then, access is restricted and prior deletion instructions are reapplied if data is restored. Where applicable law requires particular data to be kept, promobile isolates it from ordinary use and retains it only as required. On request, promobile confirms deletion.",
      ],
    },
    {
      title: "9. Liability and contact",
      body: [
        "The limits in the agreement apply to claims under this DPA to the extent permitted by applicable law and any mandatory transfer clauses. They do not limit the statutory rights of individuals or powers of supervisory authorities. Contact [privacy@promobile.app](mailto:privacy@promobile.app) for DPA notices and requests.",
      ],
    },
    {
      title: "Schedule A. Description of processing",
      body: [
        "Subject matter and purpose. Operating the Workspace and Apple Ads connections, matching configured attribution and revenue events to campaigns, analytics, reports, notifications, automation, support, storage, export and deletion.",
        "Data subjects. End users of the Customer's or its clients' apps whose events the Customer transmits. Customer or client personnel and report recipients where their information is supplied for processing on the Customer's behalf.",
        "Categories. Integration-provider IDs, permitted device or attribution identifiers, transaction IDs, app and bundle IDs, event types and timestamps, geography, revenue and refund amounts, campaign associations, report recipient details and technical data necessary for the configured features. Aggregate Apple Ads metrics are covered by this DPA only to the extent they include personal data. Special-category data is outside the intended scope.",
        "Frequency and operations. Continuous or periodic syncs and event feeds during connection, plus occasional transfers in response to customer instructions. Operations include collection, recording, matching, reporting, storage, transmission, access, backup, export and deletion.",
        "Duration. Service term, followed by return or deletion under section 8. Authorized retention for reactivation is limited to 12 months. Legal retention and isolated backups are governed by section 8.",
        "Locations. The primary hosting region stated in the Privacy Policy is Stockholm, Sweden. Authorized personnel may access data from Armenia and other countries inside and outside the EEA, as described in the Privacy Policy. Sub-processor locations are identified in the applicable register and completed transfer annexes.",
        "Contacts. The Workspace Owner or designated privacy contact for the Customer. [privacy@promobile.app](mailto:privacy@promobile.app) for promobile.",
      ],
    },
    {
      title: "Schedule B. Technical and organizational measures",
      body: [
        "Transport encryption using TLS. Encryption at rest for Apple Ads and integration tokens, API keys and webhook secrets. Salted password hashing for platform account credentials.",
        "Role-based permissions scoped to workspaces and apps. Staff access limited by role and operational need, with confidentiality obligations and revocation when access is no longer required.",
        "Separation of development and production. Activity logs for Workspace changes and server and security logs for troubleshooting and incident investigation.",
        "Backups and restricted restoration. Procedures for approved exports and deletion, with the applicable deadlines in section 8.",
        "Incident handling and escalation, review of access and security measures in light of risk, and contractual safeguards for sub-processors. These measures support the assistance described in sections 5 and 6.",
      ],
    },
  ],
};
