"use client";

import { useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import s from "./SideNav.module.css";

/** A list next to the text; a strip of tabs where there is no room for one. */
export function SideNav({
  label,
  heading = true,
  items,
  current,
}: {
  label: string;
  /** Whether the label also stands over the list. */
  heading?: boolean;
  /** Other pages, or `#sections` of this one. */
  items: { href: string; title: string }[];
  /** The href of the open one. */
  current?: string;
}) {
  const list = useRef<HTMLUListElement>(null);

  // the strip is wider than a phone, so bring the open tab into sight
  useEffect(() => {
    const strip = list.current;
    const tab = strip?.querySelector<HTMLElement>("[aria-current]")?.parentElement;
    if (!strip || !tab) return;

    const gutter = parseFloat(getComputedStyle(strip).paddingLeft);
    const start = tab.offsetLeft - gutter;
    const end = tab.offsetLeft + tab.offsetWidth + gutter - strip.clientWidth;
    if (strip.scrollLeft > start) strip.scrollLeft = start;
    else if (strip.scrollLeft < end) strip.scrollLeft = end;
  }, [current]);

  return (
    <nav className={s.nav} aria-label={label}>
      {heading && <p aria-hidden="true">{label}</p>}
      <ul ref={list}>
        {items.map(({ href, title }) => {
          const open = href === current;
          return (
            <li key={href}>
              {href.startsWith("#") ? (
                <a href={href} aria-current={open ? "location" : undefined}>
                  {title}
                </a>
              ) : (
                <Link href={href} aria-current={open ? "page" : undefined}>
                  {title}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
