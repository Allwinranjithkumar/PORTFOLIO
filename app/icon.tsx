import { ImageResponse } from "next/og";
import { colors } from "@/lib/theme";

export const size = { width: 64, height: 64 };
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
          borderRadius: 16,
          fontSize: 32,
          color: colors.bg,
          backgroundImage: `linear-gradient(135deg, ${colors.accent}, ${colors.accentSoft})`,
        }}
      >
        AR
      </div>
    ),
    size,
  );
}
