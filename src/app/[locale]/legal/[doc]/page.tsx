import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { legalDocs } from "@/content/legal";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { notFoundMetadata, pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; doc: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return legalDocs.map(({ slug }) => ({ doc: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, doc: slug } = await params;
  const doc = legalDocs.find((d) => d.slug === slug);
  if (!doc) return notFoundMetadata;

  return pageMetadata({
    locale,
    path: `/legal/${slug}`,
    title: `${doc.title} — Promobile`,
    description: doc.lede,
  });
}

export default async function LegalDocPage({ params }: Props) {
  const { locale, doc: slug } = await params;
  const doc = legalDocs.find((d) => d.slug === slug);
  if (!hasLocale(routing.locales, locale) || !doc) notFound();
  setRequestLocale(locale);

  return <LegalArticle doc={doc} />;
}
