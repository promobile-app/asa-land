import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { getContent } from "@/content";
import { legalDocs, legalNavNames } from "@/content/legal";
import { Nav } from "@/components/nav/Nav";
import { LegalNav } from "@/components/legal/LegalNav";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Footer } from "@/components/sections/Footer";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";
import s from "@/components/legal/Legal.module.css";

/** Everything around the document, so switching documents swaps only the text. */
export default async function LegalLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const c = getContent(locale);

  return (
    <WaitlistProvider copy={c.waitlist} locale={locale}>
      <Nav nav={c.nav} dock={false} />

      <main className="wrap">
        <div className={s.intro}>
          <h1 className="h-hero">{c.legal.title}</h1>
        </div>

        <div className={s.content}>
          <LegalNav
            label={c.legal.listLabel}
            docs={legalDocs.map(({ slug, title }) => ({ slug, title: legalNavNames[slug] ?? title }))}
          />
          {children}
        </div>
      </main>

      <Footer copy={c.footer} languageGroup={c.nav.languageGroup} home="/" dock={false}>
        <ClosingCta copy={c.cta} />
      </Footer>
    </WaitlistProvider>
  );
}
