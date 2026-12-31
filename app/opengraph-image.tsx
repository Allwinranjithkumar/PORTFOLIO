import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { colors, rgba } from "@/lib/theme";

export const alt = `${site.name}. ${site.tagline}`;
export const size = { width: 1200, height: 630 };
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
          padding: 80,
          color: colors.text,
          backgroundColor: colors.bg,
          backgroundImage: `radial-gradient(circle at 90% 10%, ${rgba(colors.accent, 0.3)}, ${rgba(colors.accent, 0)} 55%)`,
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 72,
            color: colors.bg,
            backgroundImage: `linear-gradient(135deg, ${colors.accent}, ${colors.accentSoft})`,
          }}
        >
          AR
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, letterSpacing: -4, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 44, color: colors.accentSoft, marginTop: 16 }}>{site.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
