import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "solid" | "outline" | "light" | "outline-light" | "text" | "text-light";

const styles: Record<Variant, string> = {
  solid: "bg-charcoal text-ivory hover:bg-graphite",
  outline: "border border-charcoal/70 text-charcoal hover:bg-charcoal hover:text-ivory",
  light: "bg-ivory text-charcoal hover:bg-limestone",
  "outline-light": "border border-ivory/55 text-ivory hover:bg-ivory hover:text-charcoal",
  text: "px-0! text-charcoal",
  "text-light": "px-0! text-ivory",
};

/** Primary call-to-action link with a subtle magnetic hover (GSAP quickTo). */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
  arrow = true,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
}) {
  const isText = variant.startsWith("text");
  const cls = [
    "group/btn inline-flex min-h-12 items-center gap-3 px-7 text-[0.75rem] font-medium tracking-[0.16em] uppercase transition-colors duration-500 ease-[var(--ease-stone)]",
    styles[variant],
    className,
  ].join(" ");
  const inner = (
    <>
      <span className={isText ? "link-underline" : ""}>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-[var(--ease-stone)] group-hover/btn:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </>
  );
  const el = external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
  return isText ? el : <Magnetic>{el}</Magnetic>;
}
