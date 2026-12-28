import { Fragment } from "react";
import type { LegalDoc, LegalTable } from "@/content/legal";
import { RichText } from "@/components/ui/RichText";
import s from "./Legal.module.css";

export function LegalArticle({ doc }: { doc: LegalDoc }) {
  return (
    // the documents are in English whatever the language of the page
    <article className={`${s.article} ${doc.muted ? s.muted : ""}`} lang="en">
      <h2 className="h-section">{doc.title}</h2>
      <p className={s.updated}>{doc.updated}</p>
      {doc.showLede && <p className={s.lede}>{doc.lede}</p>}

      {doc.sections.map((section) => (
        <Fragment key={section.title}>
          <h3>{section.title}</h3>
          {section.body.map((block, i) =>
            typeof block === "string" ? (
              <p key={i}>
                <RichText>{block}</RichText>
              </p>
            ) : (
              <Table key={i} table={block} />
            ),
          )}
        </Fragment>
      ))}
    </article>
  );
}

/* The roles are spelled out because a phone lays the rows out as blocks, and a
   table that is not displayed as one stops being read out as one. */
function Table({ table }: { table: LegalTable }) {
  return (
    <table role="table" className={s.table}>
      <thead role="rowgroup">
        <tr role="row" style={{ gridTemplateColumns: table.columns }}>
          {table.head.map((title) => (
            <th key={title} role="columnheader" scope="col">
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {table.rows.map((row) => (
          <tr key={row[0]} role="row" style={{ gridTemplateColumns: table.columns }}>
            {row.map((cell, i) => (
              <td key={i} role="cell" data-label={table.head[i]}>
                <RichText>{cell}</RichText>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
