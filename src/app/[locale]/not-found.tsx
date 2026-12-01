import { getDictionary } from "@/i18n/get-dictionary";
import { localePath } from "@/i18n/config";
import { getLocale } from "@/i18n/get-dictionary";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default async function NotFound() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-32 pb-24">
      <p className="eyebrow text-bronze">404</p>
      <h1 className="mt-6 font-serif text-headline">{dict.common.notFoundTitle}</h1>
      <p className="mt-6 max-w-md text-stone">{dict.common.notFoundText}</p>
      <div className="mt-10">
        <ButtonLink href={localePath(locale)}>{dict.common.notFoundCta}</ButtonLink>
      </div>
    </section>
  );
}
