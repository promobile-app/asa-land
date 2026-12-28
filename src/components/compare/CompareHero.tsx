import { compare } from "@/content/compare";
import { DemoButton } from "./DemoButton";
import s from "./Compare.module.css";

export function CompareHero({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className={`wrap ${s.hero}`}>
      <p className={s.eyebrow}>{eyebrow}</p>
      <h1 className="h-hero">{title}</h1>
      <p className={s.lede}>{compare.hero.lede}</p>
      <div className={s.buttons}>
        <DemoButton location="hero" />
      </div>
      <p className={s.note}>{compare.hero.note}</p>
    </div>
  );
}
