import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { compare, comparePages } from "@/content/compare";
import { CompareHero } from "@/components/compare/CompareHero";
import { CompareTable } from "@/components/compare/CompareTable";
import { Cost } from "@/components/compare/Cost";
import { DemoBanner } from "@/components/compare/DemoBanner";
import { Different } from "@/components/compare/Different";
import { Migrate } from "@/components/compare/Migrate";
import { TeamScenes } from "@/components/compare/art/TeamScenes";
import { Faq } from "@/components/sections/Faq";
import { Funnel } from "@/components/sections/Funnel";
import { Crumbs } from "@/components/ui/Crumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { plainText } from "@/components/ui/RichText";
import { links } from "@/lib/links";
import { notFoundMetadata, pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string; slug: string }> };

// the list is closed: any other address is a 404
export const dynamicParams = false;

export const generateStaticParams = () => comparePages.map(({ slug }) => ({ slug }));

const find = (slug: string) => comparePages.find((page) => page.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = find(slug);
  if (!page) return notFoundMetadata;
  return pageMetadata({ locale, path: `/vs/${slug}`, ...page.meta });
}

export default async function ComparisonPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const page = find(slug);
  if (!page) notFound();

  const questions = [...compare.faq.items, page.both];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
          })),
        }}
      />

      <div className="wrap">
        <Crumbs
          label={compare.breadcrumbLabel}
          parent={{ href: links.compare, title: compare.crumb }}
          current={page.table.title}
        />
      </div>
      <CompareHero eyebrow={page.hero.eyebrow} title={page.hero.title} />
      <Different />
      <CompareTable table={page.table} prices={page.price.rows[1]} />
      <Funnel copy={compare.team} Scenes={TeamScenes} large />
      <Cost price={page.price} lede={page.priceLede} />
      <Migrate slug={page.slug} name={page.name} />
      <DemoBanner />
      <Faq copy={{ title: compare.faq.title, items: questions }} variant="compare" />
    </>
  );
}
