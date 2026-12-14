import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { bullGeometry as g } from "@/components/brand/bull-geometry";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "BlackBull Studios";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${g.viewBox}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#635BFF"/><stop offset="1" stop-color="#00D4AA"/></linearGradient></defs><path d="${g.hornLeft}" fill="url(#g)"/><path d="${g.hornRight}" fill="url(#g)"/><path d="${g.faceLeft}" fill="#F4F4F5"/><path d="${g.faceRight}" fill="#F4F4F5" opacity="0.62"/><path d="${g.eyeLeft}" fill="#09090B"/><path d="${g.eyeRight}" fill="#09090B"/></svg>`;

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale === "es" ? "es" : "en", namespace: "Hero" });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#09090B",
        backgroundImage:
          "radial-gradient(circle at 85% 20%, rgba(99,91,255,0.35), transparent 45%), radial-gradient(circle at 70% 90%, rgba(0,212,170,0.18), transparent 40%)",
        color: "#F4F4F5",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <img
          width={72}
          height={72}
          alt=""
          src={`data:image/svg+xml;base64,${Buffer.from(markSvg).toString("base64")}`}
        />
        <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: -1 }}>BlackBull Studios</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {`${t("titleLine1")} ${t("titleLine2")} ${t("titleAccent")}`}
        </div>
        <div style={{ marginTop: 28, fontSize: 30, color: "#A1A1AA", maxWidth: 900 }}>
          {t("subtitle")}
        </div>
      </div>
    </div>,
    size,
  );
}
