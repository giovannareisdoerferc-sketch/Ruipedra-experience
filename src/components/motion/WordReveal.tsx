/**
 * Splits a heading into masked words. Animated by <RevealScope>
 * (server-rendered; the text stays fully readable without JS).
 */
export function WordReveal({
  children,
  as: Tag = "h2",
  className = "",
  id,
}: {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
}) {
  const words = children.split(/\s+/).filter(Boolean);
  return (
    <Tag className={className} data-words id={id}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <span data-word className="inline-block">
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
