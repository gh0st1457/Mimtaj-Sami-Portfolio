import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";

/** Rendered once at build time — required for static export. */
export const dynamic = "force-static";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.headline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "72px 84px",
          borderTop: "8px solid #111111",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#2563EB",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              backgroundColor: "#2563EB",
            }}
          />
          <span>{SITE_CONFIG.roleLabel}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#111111",
              lineHeight: 1.05,
            }}
          >
            {SITE_CONFIG.shortBrand}
          </div>
          <div
            style={{
              fontSize: 26,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#2563EB",
            }}
          >
            {SITE_CONFIG.headline}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#666666",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            {SITE_CONFIG.supportingStatement}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E5E5",
            paddingTop: "24px",
            fontSize: 18,
            color: "#666666",
          }}
        >
          <span>Daffodil International University • Bangladesh</span>
          <span>{SITE_CONFIG.siteUrl.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
