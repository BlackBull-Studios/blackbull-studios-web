import { getTranslations } from "next-intl/server";
import { BullMark } from "@/components/brand/bull-mark";
import { Link } from "@/i18n/navigation";

export default async function LocaleNotFound() {
  const t = await getTranslations("NotFound");
  return (
    <main className="container-page grid min-h-dvh place-items-center py-24 text-center">
      <div className="flex flex-col items-center">
        <BullMark idPrefix="nf" className="size-16 text-text" />
        <p className="mt-8 font-mono text-sm text-muted">404</p>
        <h1 className="mt-3 text-headline font-semibold">{t("title")}</h1>
        <p className="mt-4 max-w-md text-muted">{t("description")}</p>
        <Link
          href="/"
          className="mt-10 inline-flex h-12 items-center rounded-full bg-text px-6 font-medium text-bg transition hover:bg-white"
        >
          {t("back")}
        </Link>
      </div>
    </main>
  );
}
