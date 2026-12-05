import { ImageResponse } from "next/og";

/**
 * Metadata image routes are dynamic by default. Under `output: "export"` they
 * must opt in to being rendered once at build time, otherwise Next refuses to
 * collect page data for them.
 */
export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#111111",
          color: "#FFFFFF",
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: "0.06em",
          borderBottom: "3px solid #2563EB",
        }}
      >
        MS
      </div>
    ),
    {
      ...size,
    }
  );
}
