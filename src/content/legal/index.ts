import type { LegalDoc } from "./types";
import { terms } from "./terms";
import { privacy } from "./privacy";
import { refunds } from "./refunds";
import { cookies } from "./cookies";
import { dpa } from "./dpa";
import { sla } from "./sla";

/**
 * In the order of the list on the page. There is one English edition for every
 * language: the documents themselves say that the English text prevails, so a
 * translation is a decision for a lawyer, not for a copy file.
 */
export const legalDocs: LegalDoc[] = [terms, privacy, refunds, cookies, dpa, sla];

/**
 * The names in the list on the page, in the words of the design; the documents
 * keep their own titles. A document missing here is listed by its title.
 */
export const legalNavNames: Record<string, string> = {
  terms: "Terms of Use",
  privacy: "Privacy policy",
  refunds: "Refund policy",
  cookies: "Cookies",
  dpa: "DPA",
  sla: "SLA",
};

export type { LegalDoc, LegalTable } from "./types";
