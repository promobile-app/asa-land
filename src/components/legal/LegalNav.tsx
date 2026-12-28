"use client";

import { SideNav } from "@/components/ui/SideNav";
import { usePathname } from "@/i18n/navigation";

export function LegalNav({
  label,
  docs,
}: {
  label: string;
  docs: { slug: string; title: string }[];
}) {
  return (
    <SideNav
      label={label}
      heading={false}
      items={docs.map(({ slug, title }) => ({ href: `/legal/${slug}`, title }))}
      current={usePathname()}
    />
  );
}
