import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { Nav } from "@/components/nav/Nav";
import { Hero } from "@/components/hero/Hero";
import { Stack } from "@/components/sections/Stack";
import { Funnel } from "@/components/sections/Funnel";
import { FunnelScenes } from "@/components/sections/art/FunnelScenes";
import { Safe } from "@/components/sections/Safe";
import { Steps } from "@/components/sections/Steps";
import { Bento } from "@/components/sections/Bento";
import { Mcp } from "@/components/sections/Mcp";
import { Team } from "@/components/sections/Team";
import { Press } from "@/components/sections/Press";
import { Faq } from "@/components/sections/Faq";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const c = getContent(locale);

  // The FAQ is written to be quoted, so let search engines quote it.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <WaitlistProvider copy={c.waitlist} locale={locale}>
      <JsonLd data={faqSchema} />

      <Nav nav={c.nav} />

      <main>
        <Hero copy={c.hero} />
        <Stack copy={c.stack} />
        <Funnel copy={c.funnel} Scenes={FunnelScenes} />
        <Safe copy={c.safe} />
        <Steps copy={c.steps} />
        <Bento copy={c.bento} />
        <Mcp copy={c.mcp} />
        <Team copy={c.team} />
        <Press copy={c.press} />
        <Faq copy={c.faq} variant="home" />
      </main>

      <Footer copy={c.footer} languageGroup={c.nav.languageGroup}>
        <ClosingCta copy={c.cta} />
      </Footer>
    </WaitlistProvider>
  );
}
