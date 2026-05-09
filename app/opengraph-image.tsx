import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#09090b",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
        }}
      >
        <div style={{ color: "#7c3aed", fontSize: 24, marginBottom: 24 }}>
          Daraja Digital
        </div>
        <div
          style={{
            color: "#ffffff",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          We build the bridge.
        </div>
        <div style={{ color: "#a1a1aa", fontSize: 28, marginTop: 24 }}>
          Software. Engineered.
        </div>
      </div>
    ),
    { ...size }
  );
}
