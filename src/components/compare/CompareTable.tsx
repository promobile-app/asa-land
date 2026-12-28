import { compare, notPublished, type ComparePage } from "@/content/compare";
import type { Cell } from "@/content/pricing";
import { DemoButton } from "./DemoButton";
import s from "./Table.module.css";

const copy = compare.table;

/**
 * Promobile against the two plans of a competitor. The phone has room for one of
 * them: the switch over the table picks which, in CSS alone.
 */
export function CompareTable({
  table,
  prices,
}: {
  table: ComparePage["table"];
  /** What the two plans cost, under their names. */
  prices: [string, string];
}) {
  return (
    <section className={`wrap sec ${s.compare} ${table.compact ? s.compact : ""}`} aria-labelledby="compare-title">
      <h2 className={`h-section ${s.title}`} id="compare-title">
        {table.title}
      </h2>

      <table className={s.table} aria-labelledby="compare-title">
        <thead>
          <tr className={s.switch}>
            <td colSpan={4}>
              <div role="radiogroup" aria-label={copy.switchLabel}>
                {table.columns.map((plan, i) => (
                  <label key={plan}>
                    <input type="radio" name="plan" value={i} defaultChecked={i === 0} />
                    {plan}
                  </label>
                ))}
              </div>
            </td>
          </tr>
          <tr className={s.heads}>
            <th scope="col">
              <span className="sr-only">{copy.feature}</span>
            </th>
            <th scope="col">
              <span className={s.plan}>{copy.ours}</span>
              <span className={s.price}>{copy.price}</span>
              <span className={s.action}>
                <DemoButton location="pricing" size="sm" />
              </span>
            </th>
            {table.columns.map((plan, i) => (
              <th key={plan} scope="col" className={PLANS[i]}>
                <span className={s.plan}>{plan}</span>
                <span className={s.price}>{prices[i]}</span>
              </th>
            ))}
          </tr>
        </thead>

        {table.groups.map((group) => (
          <tbody key={group.title}>
            <tr className={s.group}>
              <th scope="rowgroup" colSpan={4}>
                {group.title}
              </th>
            </tr>
            {group.rows.map(([feature, ours, ...theirs]) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td>
                  <Value value={ours} />
                </td>
                {theirs.map((value, i) => (
                  <td key={i} className={PLANS[i]}>
                    <Value value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      <p className={s.note}>{table.note}</p>
    </section>
  );
}

const PLANS = [s.first, s.second];

function Value({ value }: { value: Cell }) {
  if (value === notPublished) return <span className={s.unknown}>{value}</span>;
  if (typeof value === "string") return value;
  if (!value) return copy.no;
  return (
    <>
      <svg className={s.check} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <use href="/icons/pricing.svg#check" />
      </svg>
      <span className="sr-only">{copy.yes}</span>
    </>
  );
}
