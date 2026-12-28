"use client";

import type { pricing } from "@/content/pricing";
import { Faq } from "@/components/sections/Faq";
import { useSales } from "./SalesProvider";

/** The landing's questions, with a "talk to sales" link that opens the form. */
export function PricingFaq({ copy }: { copy: typeof pricing.faq }) {
  return <Faq copy={copy} variant="pricing" actions={{ "#sales": useSales() }} />;
}
