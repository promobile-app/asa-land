import type { ReactNode } from "react";
import type { Content } from "@/content";
import { CookieSettings } from "@/components/CookieBanner";
import { LangSwitch } from "@/components/nav/LangSwitch";
import { Logo } from "@/components/ui/Logo";
import { links, supportEmail } from "@/lib/links";
import s from "./Footer.module.css";

const COMPETITORS = [
  { name: "Asapty", slug: "asapty" },
  { name: "SplitMetrics", slug: "splitmetrics" },
  { name: "AppTweak", slug: "apptweak" },
  { name: "MobileAction", slug: "mobileaction" },
];

const SOCIALS = [
  {
    name: "LinkedIn",
    href: links.linkedin,
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    name: "Instagram",
    href: links.instagram,
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z",
  },
  {
    name: "Facebook",
    href: links.facebook,
    path: "M24 12.07C24 5.45 18.63.07 12 .07S0 5.45 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.39H7.08v-3.46h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.52c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.46h-2.8v8.39C19.61 23.02 24 18.06 24 12.07z",
  },
];

const external = { target: "_blank", rel: "noopener" } as const;

export function Footer({
  copy,
  languageGroup,
  home = "#top",
  dock = true,
  children,
}: {
  copy: Content["footer"];
  languageGroup: string;
  /** Where the logo leads: up the landing, or back to it from another page. */
  home?: string;
  /** Leaves room for the floating phone menu; the same switch as in Nav. */
  dock?: boolean;
  /** The closing call, which sits on the same background. */
  children: ReactNode;
}) {
  return (
    <footer className={`${s.footer} ${dock ? s.withDock : ""}`}>
      <div className="wrap">
        {children}

        <div className={s.columns}>
          <div className={s.brand}>
            <a href={home} className={s.logo} aria-label="Promobile">
              <Logo />
            </a>
            <div className={s.support}>
              <h3>{copy.support}</h3>
              <a href={links.support}>{supportEmail}</a>
            </div>
            <ul className={s.socials}>
              {SOCIALS.map((social) => (
                <li key={social.name}>
                  <a href={social.href} aria-label={social.name} {...external}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Column title={copy.company}>
            <a href={links.pricing}>{copy.pricing}</a>
            <a href={links.blog}>{copy.blog}</a>
            <a href={links.careers} {...external}>
              {copy.careers}
            </a>
          </Column>

          <Column title={copy.compare} id="compare">
            {COMPETITORS.map((c) => (
              <a key={c.slug} href={links.versus(c.slug)}>
                vs {c.name}
              </a>
            ))}
          </Column>

          <Column title={copy.legal}>
            <a href={links.privacy}>{copy.privacy}</a>
            <a href={links.terms}>{copy.terms}</a>
            <a href={links.refunds}>{copy.refunds}</a>
            <a href={links.cookies}>{copy.cookies}</a>
            <a href={links.dpa}>{copy.dpa}</a>
            <a href={links.sla}>{copy.sla}</a>
            <CookieSettings>{copy.cookieSettings}</CookieSettings>
          </Column>
        </div>

        <div className={s.legal}>
          <span>{copy.builtBy}</span>
          <LangSwitch groupLabel={languageGroup} />
          <span>{copy.rights}</span>
        </div>
      </div>
    </footer>
  );
}

function Column({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode[];
}) {
  return (
    <div id={id}>
      <h3>{title}</h3>
      <ul className={s.links}>
        {children.flat().map((link, i) => (
          <li key={i}>{link}</li>
        ))}
      </ul>
    </div>
  );
}
