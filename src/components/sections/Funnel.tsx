"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { ComponentType } from "react";
import { useInView, useReducedMotion } from "motion/react";
import type { Content } from "@/content";
import { useFinePointer } from "@/lib/useFinePointer";
import { useTallest } from "@/lib/useTallest";
import s from "./Funnel.module.css";

/** How long a point stays open before the next one takes over. */
const DURATION = 4000;
/** A pointer passing through should not open anything. */
const INTENT = 120;
/** The list reflows as a point opens; ignore what slides under the pointer. */
const LOCK = 650;
/** Matches the opacity fade of a bar that is no longer active. */
const BAR_FADE = 320;

/** The pictures of the points, stacked and cross-faded. */
export type ScenesProps = {
  active: number;
  /** False while the block is off screen: the scenes wait for the visitor. */
  live: boolean;
  labels: string[];
};

/**
 * A list of points and their pictures. A bar on the open point fills over four
 * seconds, then the next one opens. Hovering opens a point and holds it, click
 * and focus open it too, and nothing moves by itself with reduced motion.
 */
export function Funnel({
  copy,
  Scenes,
  large = false,
}: {
  copy: Content["funnel"];
  Scenes: ComponentType<ScenesProps>;
  /** Keeps the sizes of 1440 at 1280, as the comparisons do in the design. */
  large?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  useTallest(list);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const running = useRef<Animation | null>(null);

  const visible = useInView(section, { amount: 0.4 });
  const visibleRef = useRef(visible);
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const baseId = useId();
  const count = copy.items.length;

  /* the four-second bar */
  useEffect(() => {
    const bar = bars.current[active];
    if (!bar || reduce || held) {
      running.current?.cancel();
      running.current = null;
      return;
    }

    const anim = bar.animate(
      [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }],
      { duration: DURATION, easing: "linear", fill: "forwards" },
    );
    anim.onfinish = () => setActive((active + 1) % count);
    if (!visibleRef.current) anim.pause();
    running.current = anim;

    return () => {
      anim.onfinish = null;
      // leave it filled while it fades out, then give the bar back to the CSS
      window.setTimeout(() => anim.cancel(), BAR_FADE);
    };
  }, [active, held, reduce, count]);

  useEffect(() => {
    visibleRef.current = visible;
    if (visible) running.current?.play();
    else running.current?.pause();
  }, [visible]);

  /* hover with intent */
  const pointer = useRef({ x: 0, y: 0 });
  const timer = useRef(0);
  const lockedUntil = useRef(0);
  const activeRef = useRef(active);
  activeRef.current = active;

  const hover = useCallback((index: number, recheck = true) => {
    window.clearTimeout(timer.current);
    const wait = Math.max(INTENT, lockedUntil.current - performance.now());
    timer.current = window.setTimeout(() => {
      // after the lock, open whatever is under the pointer by now
      const el = document.elementFromPoint(pointer.current.x, pointer.current.y);
      const li = el?.closest("li") ?? null;
      const under = li ? Array.from(list.current?.children ?? []).indexOf(li) : index;
      if (under < 0 || under === activeRef.current) return;

      lockedUntil.current = performance.now() + LOCK;
      setActive(under);
      if (recheck) hover(under, false); // once more when the list settles
    }, wait);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <section
      ref={section}
      id="why"
      className={`wrap sec ${s.funnel} ${large ? s.large : ""}`}
      aria-labelledby={`${baseId}-title`}
    >
      <div>
        <h2 className={`h-section ${s.title}`} id={`${baseId}-title`}>
          {copy.title}
        </h2>

        <ol
          ref={list}
          className={s.points}
          aria-label={copy.listLabel}
          onMouseEnter={() => fine && setHeld(true)}
          onMouseLeave={() => {
            setHeld(false);
            window.clearTimeout(timer.current);
          }}
          onMouseMove={(e) => {
            pointer.current = { x: e.clientX, y: e.clientY };
          }}
        >
          {copy.items.map((item, i) => {
            const on = i === active;
            return (
              <li
                key={item.title}
                className={`${s.point} ${on ? s.isActive : ""} ${on && held ? s.isHeld : ""}`}
                onMouseEnter={(e) => {
                  if (!fine) return;
                  pointer.current = { x: e.clientX, y: e.clientY };
                  hover(i);
                }}
              >
                <span className={s.bar} aria-hidden="true">
                  <i
                    ref={(el) => {
                      bars.current[i] = el;
                    }}
                  />
                </span>
                <button
                  type="button"
                  className={s.button}
                  aria-expanded={on}
                  aria-controls={`${baseId}-${i}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  {item.title}
                </button>
                <div className={s.desc} id={`${baseId}-${i}`}>
                  <div>
                    <p className="text">
                      <span data-text>{item.body}</span>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <Scenes active={active} live={visible} labels={copy.items.map((i) => i.alt)} />
    </section>
  );
}
