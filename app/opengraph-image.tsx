import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 92, background: "#0b101a", color: "#fff", fontFamily: "Arial, sans-serif" }}>
      <div style={{ fontSize: 26, letterSpacing: 5, color: "#a78bfa", marginBottom: 26 }}>FULL STACK DEVELOPER · JAIPUR</div>
      <div style={{ display: "flex", fontSize: 100, fontWeight: 800, letterSpacing: -5, lineHeight: 1.1 }}>Akash Meena<span style={{ color: "#a78bfa" }}>.</span></div>
      <div style={{ fontSize: 36, color: "#cbd5e1", marginTop: 24 }}>Web platforms · APIs · AI systems</div>
    </div>,
    size,
  );
}
