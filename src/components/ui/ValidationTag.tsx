/** Marks content that must be confirmed by the company before launch. */
export function ValidationTag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`validate-tag ${className}`}>{children}</span>;
}
