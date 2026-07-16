import { ImageResponse } from "next/og";
import { siteConfig } from "@/constants/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#123b48",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(214,161,28,0.25), transparent 45%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <span style={{ fontSize: 92, fontWeight: 800, color: "#d6a11c" }}>UPSKILL</span>
          <span style={{ fontSize: 44, color: "#fbf7ee" }}>with me</span>
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 24,
            letterSpacing: 6,
            color: "#f5efdf99",
            fontWeight: 600,
          }}
        >
          {siteConfig.mentor.toUpperCase()}
        </div>
        <div style={{ marginTop: 40, fontSize: 28, color: "#f5efdf" }}>{siteConfig.title}</div>
      </div>
    ),
    { ...size }
  );
}
