import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#263fcf", borderRadius: 17 }}>
      <div style={{ display: "flex", position: "relative", width: 48, height: 42 }}>
        <div style={{ position: "absolute", width: 14, height: 42, left: 8, top: 0, background: "#ffffff", transform: "skewX(-23deg)" }} />
        <div style={{ position: "absolute", width: 14, height: 42, right: 8, top: 0, background: "#bfcaff", transform: "skewX(23deg)" }} />
      </div>
    </div>,
    size,
  );
}
