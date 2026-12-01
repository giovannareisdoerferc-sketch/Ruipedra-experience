/** Instant shell while a material page streams in. */
export default function Loading() {
  return (
    <div className="shell pt-28 pb-24 md:pt-36" aria-busy="true">
      <div className="h-4 w-40 bg-limestone" />
      <div className="mt-12 h-[clamp(2.5rem,5.6vw,5.75rem)] w-2/3 bg-limestone" />
      <div className="mt-12 h-[56vh] w-full bg-limestone md:h-[78vh]" />
    </div>
  );
}
