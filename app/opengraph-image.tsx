import { ImageResponse } from "next/og";
import { SITE_INFO } from "@/constants/content";

export const runtime = "nodejs";
export const alt = "Gustavo Gouveia — Desenvolvedor Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "66px 76px", position: "relative", overflow: "hidden", background: "#0b0e11", color: "#eceee9", fontFamily: "Arial, sans-serif" }}>
      <div style={{ position: "absolute", width: 550, height: 550, right: 10, top: 35, borderRadius: "50%", background: "rgba(189,237,146,.04)", border: "1px solid rgba(189,237,146,.18)", display: "flex" }} />
      <div style={{ position: "absolute", width: 420, height: 420, right: 75, top: 100, borderRadius: "50%", border: "1px dashed rgba(189,237,146,.2)", display: "flex" }} />
      <div style={{ display: "flex", flexDirection: "column", zIndex: 1, maxWidth: 720 }}>
        <div style={{ fontSize: 13, letterSpacing: 3, color: "#a1aaa9", marginBottom: 36, display: "flex" }}>SOFTWARE DEVELOPER / PORTFOLIO V.02</div>
        <div style={{ fontSize: 100, fontWeight: 700, lineHeight: .98, letterSpacing: -6, display: "flex", flexDirection: "column" }}>
          <span>Gustavo</span><span style={{ color: "#bded92" }}>Gouveia</span>
        </div>
        <div style={{ marginTop: 26, fontSize: 22, color: "#a1aaa9", display: "flex" }}>Entre a ideia e o código, conexões que importam.</div>
        <div style={{ marginTop: 42, fontSize: 15, letterSpacing: 2, color: "#bded92", display: "flex" }}>{new URL(SITE_INFO.website).hostname}</div>
      </div>
      <div style={{ position: "absolute", right: 160, top: 230, display: "flex", alignItems: "center", justifyContent: "center", width: 180, height: 180, borderRadius: 90, border: "1px solid #bded92", color: "#bded92", fontSize: 69, fontWeight: 700, letterSpacing: -7 }}>GG</div>
    </div>,
    size,
  );
}
