import { Link } from "@/i18n/navigation";

const LINK = String.raw`\[[^\]]+\]\([^)\s]+\)`;
const LINKS = new RegExp(`(${LINK})`);
const ALL = new RegExp(String.raw`(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|${LINK})`);

/** Where a link in the copy may lead; anything else stays plain text. */
const SAFE = /^(https?:\/\/|mailto:|\/|#)/i;

/**
 * Plain text with `[label](href)` links, and with `emphasis` also `**bold**`
 * and `*italic*`. `actions` turns a link into a button: the key is its href.
 * It stays an `<a>`, because a `<button>` cannot wrap inside a line of text.
 */
export function RichText({
  children,
  emphasis = false,
  actions,
}: {
  children: string;
  emphasis?: boolean;
  actions?: Record<string, () => void>;
}) {
  return children.split(emphasis ? ALL : LINKS).map((part, i) => {
    // split() with one group: text, match, text, match, ... text
    if (i % 2 === 0) return part;

    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;

    const [label, href] = part.slice(1, -1).split("](");
    const action = actions?.[href];
    if (action) {
      return (
        <a
          key={i}
          href={href}
          role="button"
          onClick={(e) => {
            e.preventDefault();
            action();
          }}
          onKeyDown={(e) => {
            if (e.key !== " ") return;
            e.preventDefault();
            action();
          }}
        >
          {label}
        </a>
      );
    }
    if (!SAFE.test(href)) return label;
    if (href.startsWith("/")) {
      return (
        <Link key={i} href={href}>
          {label}
        </Link>
      );
    }
    return (
      <a
        key={i}
        href={href}
        {...(href.startsWith("http") && { target: "_blank", rel: "noopener" })}
      >
        {label}
      </a>
    );
  });
}

/** The same text without the markup, for structured data. */
export const plainText = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\s*\n\s*/g, " ");
