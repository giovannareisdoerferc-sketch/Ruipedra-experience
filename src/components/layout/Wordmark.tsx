/**
 * Typographic wordmark used in the prototype.
 * Replace with the official RUIPEDRA logo files (see ASSETS.md).
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className="text-[1.05rem] font-semibold tracking-[0.32em]">RUIPEDRA</span>
      <span className="mt-1 font-mono text-[0.5rem] tracking-[0.34em] opacity-70">WORLD OF NATURAL STONE</span>
    </span>
  );
}
