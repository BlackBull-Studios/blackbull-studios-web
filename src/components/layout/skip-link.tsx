import { getTranslations } from "next-intl/server";

export async function SkipLink() {
  const t = await getTranslations("Common");
  return (
    <a
      href="#main"
      className="sr-only rounded-full bg-text px-4 py-2 text-sm font-medium text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]"
    >
      {t("skipToContent")}
    </a>
  );
}
