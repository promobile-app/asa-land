import type { Cell, pricing } from "@/content/pricing";
import { RichText } from "@/components/ui/RichText";
import { PricingIcon, type Plan } from "./PlanPicker";
import s from "./Pricing.module.css";

export function CompareTable({
  copy,
  plans,
}: {
  copy: typeof pricing.table;
  plans: Plan[];
}) {
  return (
    <section className={`wrap sec ${s.compare}`} aria-labelledby="plans-title">
      <div className={s.intro}>
        <h2 className="h-section" id="plans-title">
          {copy.title}
        </h2>
        <p>{copy.lede}</p>
      </div>

      <table className={s.table} aria-labelledby="plans-title">
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">{copy.feature}</span>
            </th>
            {plans.map((plan) => (
              <th key={plan.name} scope="col">
                <span className={s.planName}>{plan.name}</span>
                <span className={s.planNote}>{plan.note}</span>
                <span className={s.planAction}>{plan.action}</span>
              </th>
            ))}
          </tr>
        </thead>

        {copy.groups.map((group) => (
          <tbody key={group.title}>
            <tr className={s.group}>
              <th scope="rowgroup" colSpan={3}>
                <span>{group.title}</span>
              </th>
            </tr>
            {group.rows.map(([title, sub, ...cells]) => (
              <tr key={title}>
                <th scope="row">
                  <RichText>{title}</RichText>
                  {sub && <span className={s.sub}>{sub}</span>}
                </th>
                {cells.map((value, i) => (
                  <td key={i}>
                    <Value value={value} yes={copy.yes} no={copy.no} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </section>
  );
}

function Value({ value, yes, no }: { value: Cell; yes: string; no: string }) {
  if (typeof value === "string") return value;
  return (
    <>
      {value ? (
        <PricingIcon name="check" />
      ) : (
        <span className={s.dash} aria-hidden="true">
          —
        </span>
      )}
      <span className="sr-only">{value ? yes : no}</span>
    </>
  );
}
