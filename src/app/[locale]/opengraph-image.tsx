import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "BlackBull Studios";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale === "es" ? "es" : "en", namespace: "Hero" });
  const lockup = await readFile(path.join(process.cwd(), "src/assets/brand/lockup.png"));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#000000",
        backgroundImage:
          "radial-gradient(circle at 50% 40%, rgba(124,58,255,0.22), transparent 55%)",
        color: "#F4F4F5",
      }}
    >
      <img
        width={720}
        height={181}
        alt=""
        src={`data:image/png;base64,${lockup.toString("base64")}`}
      />
      <div style={{ marginTop: 48, fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
        {`${t("titleLine1")} ${t("titleLine2")} ${t("titleAccent")}`}
      </div>
    </div>,
    size,
  );
}
