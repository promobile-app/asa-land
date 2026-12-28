"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import type { Content } from "@/content";
import { RichText } from "@/components/ui/RichText";
import { useWaitlist } from "@/components/waitlist/WaitlistProvider";
import s from "./Faq.module.css";

const EASE = [0.2, 0.7, 0.2, 1] as const;
const DURATION = 0.45;

/** Every answer is open from the start, as the design draws the list. */
export function Faq({
  copy,
  variant,
  actions,
}: {
  /** Answers take `[label](href)` links and line breaks. */
  copy: Content["faq"];
  /** The page: the design spaces the list a little differently on each. */
  variant: "home" | "pricing" | "compare";
  /** Links that do something on the page instead, by href; `#trial` is always there. */
  actions?: Record<string, () => void>;
}) {
  const baseId = useId();
  const waitlist = useWaitlist();
  const buttons = { "#trial": waitlist.open, ...actions };

  return (
    <section className={`wrap sec ${s.faq} ${s[variant]}`} id="faq" aria-labelledby={`${baseId}-title`}>
      <div className={s.head}>
        <h2 className="h-section" id={`${baseId}-title`}>
          {copy.title}
        </h2>
      </div>

      <div>
        {copy.items.map((item, i) => (
          <Item key={item.q} id={`${baseId}-${i}`} item={item} actions={buttons} />
        ))}
      </div>
    </section>
  );
}

function Item({
  id,
  item,
  actions,
}: {
  id: string;
  item: { q: string; a: string };
  actions?: Record<string, () => void>;
}) {
  const [open, setOpen] = useState(true);
  const reduce = useReducedMotion();

  return (
    <div className={s.item}>
      <h3>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={id}
          className={s.question}
        >
          {item.q}
          <Indicator open={open} />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={id}
            role="region"
            aria-label={item.q}
            key="panel"
            className={s.answer}
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: reduce ? 0.01 : DURATION, ease: EASE }}
          >
            <m.p
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: reduce
                  ? { duration: 0.01 }
                  : { duration: 0.4, delay: 0.12, ease: EASE },
              }}
              exit={{
                opacity: 0,
                y: reduce ? 0 : 8,
                transition: { duration: reduce ? 0.01 : 0.2 },
              }}
            >
              <RichText actions={actions}>{item.a}</RichText>
            </m.p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* scale along the stroke, then turn it: the other order would skew it */
const stroke = ({ rotate = 0, scaleX = 1 }: { rotate?: unknown; scaleX?: unknown }) =>
  `rotate(${rotate}) scaleX(${scaleX})`;

/** A plus that turns into a slightly larger cross. */
function Indicator({ open }: { open: boolean }) {
  const reduce = useReducedMotion();
  const transition = { duration: reduce ? 0.01 : DURATION, ease: EASE };

  return (
    <span aria-hidden="true" className={s.sign}>
      {[
        { closed: 0, opened: 45 },
        { closed: 90, opened: -45 },
      ].map(({ closed, opened }) => (
        <m.span
          key={closed}
          initial={false}
          animate={{ rotate: `${open ? opened : closed}deg`, scaleX: open ? 1.36 : 1 }}
          transition={transition}
          transformTemplate={stroke}
        />
      ))}
    </span>
  );
}
