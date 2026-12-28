"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { pricing } from "@/content/pricing";
import { Button } from "@/components/ui/Button";
import { trackCta } from "@/lib/analytics";
import { links } from "@/lib/links";
import { CompareTable } from "./CompareTable";
import { useSales } from "./SalesProvider";
import s from "./Pricing.module.css";

type Copy = Pick<typeof pricing, "standard" | "enterprise" | "table" | "showMore">;

/** The two cards and the table: the Yearly switch changes the prices in both. */
export function PlanPicker({ copy }: { copy: Copy }) {
  const { standard, enterprise } = copy;
  const [yearly, setYearly] = useState(true);
  const talk = useSales();
  const price = standard.price[yearly ? "yearly" : "monthly"];

  return (
    <>
      <section className={s.plans}>
        <article className={`${s.plan} ${s.standard}`}>
          <div className={s.head}>
            <h2>{standard.name}</h2>
            <div className={s.billing}>
              <span aria-hidden="true">{standard.yearly}</span>
              <span className={s.badge}>{standard.badge}</span>
              <button
                type="button"
                role="switch"
                aria-checked={yearly}
                aria-label={standard.yearly}
                className={s.switch}
                onClick={() => setYearly(!yearly)}
              />
            </div>
            <p>{standard.tagline}</p>
          </div>
          <Price {...price} />
          <Button
            href={links.bookDemo}
            className={s.action}
            onClick={() => trackCta("book_demo", "pricing")}
          >
            {standard.cta}
          </Button>
          <Included
            title={standard.includedTitle}
            items={standard.included}
            more={copy.showMore}
          />
        </article>

        <article className={`${s.plan} ${s.enterprise}`}>
          <div className={s.head}>
            <h2>{enterprise.name}</h2>
            <p>{enterprise.tagline}</p>
          </div>
          <Price {...enterprise.price} />
          <Button variant="secondary" className={s.action} onClick={talk}>
            {enterprise.cta}
          </Button>
          <Included
            title={enterprise.includedTitle}
            items={enterprise.included}
            more={copy.showMore}
          />
        </article>
      </section>

      <CompareTable
        copy={copy.table}
        plans={[
          {
            name: standard.name,
            note: copy.table.notes.standard,
            action: (
              <Button
                size="sm"
                href={links.bookDemo}
                onClick={() => trackCta("book_demo", "pricing")}
              >
                {standard.cta}
              </Button>
            ),
          },
          {
            name: enterprise.name,
            note: copy.table.notes.enterprise,
            action: (
              <Button size="sm" variant="secondary" onClick={talk}>
                {enterprise.cta}
              </Button>
            ),
          },
        ]}
      />
    </>
  );
}

export type Plan = { name: string; note: string; action: ReactNode };

function Price({ amount, note }: { amount: string; note: string }) {
  return (
    <div className={s.price} aria-live="polite">
      <p className={s.amount}>{amount}</p>
      <p className={s.note}>{note}</p>
    </div>
  );
}

/** The phone starts with the first three; CSS decides where that applies. */
function Included({
  title,
  items,
  more,
}: {
  title: string;
  items: { icon: string; text: string }[];
  more: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={s.included}>
      <h3>{title}</h3>
      <ul className={open ? undefined : s.short}>
        {items.map(({ icon, text }) => (
          <li key={icon}>
            <PricingIcon name={icon} />
            <span>{text}</span>
          </li>
        ))}
      </ul>
      {!open && (
        <button type="button" className={s.more} onClick={() => setOpen(true)}>
          {more}
        </button>
      )}
    </div>
  );
}

export function PricingIcon({ name }: { name: string }) {
  return (
    <svg className={s.icon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <use href={`/icons/pricing.svg#${name}`} />
    </svg>
  );
}
