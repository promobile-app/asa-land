export type LegalTable = {
  /** The widths of the columns, as `grid-template-columns`. */
  columns: string;
  head: string[];
  rows: string[][];
};

export type LegalDoc = {
  /** The last part of the address: /legal/<slug>. */
  slug: string;
  title: string;
  /** For search results. */
  lede: string;
  /** Shows the lede under the date. */
  showLede?: boolean;
  /** Grey paragraphs, and the page starts 16 higher: how the design sets it. */
  muted?: boolean;
  /** The line with the date under the title, as the document words it. */
  updated: string;
  /** `[label](href)` is the only markup honoured in the text. */
  sections: { title: string; body: (string | LegalTable)[] }[];
};
