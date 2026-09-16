import { ImageResponse } from "next/og";

export const runtime     = "edge";
export const alt         = "Sentinel Security Solutions — Armed Response Johannesburg";
export const size        = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", backgroundColor: "#0B0E18", padding: "80px", fontFamily: "sans-serif", position: "relative" }}>
        {/* Alarm bar top */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, backgroundColor: "#BE1E1E" }} />
        {/* Steel grid overlay */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 420, height: "100%", opacity: 0.05, backgroundImage: "linear-gradient(rgba(168,186,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,186,212,1) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        {/* Shield icon placeholder */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
          <div style={{ width: 52, height: 52, borderRadius: 8, backgroundColor: "rgba(190,30,30,0.15)", border: "2px solid rgba(190,30,30,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#BE1E1E", fontSize: 24 }}>⛨</div>
          <span style={{ color: "#A8BAD4", fontSize: 18, fontWeight: 700, letterSpacing: "0.08em" }}>SENTINEL SECURITY SOLUTIONS</span>
        </div>
        <div style={{ display: "flex", color: "#ffffff", fontSize: 62, fontWeight: 900, lineHeight: 1.05, maxWidth: 680, marginBottom: 20 }}>Armed response you can count on.</div>
        <div style={{ color: "rgba(168,186,212,0.65)", fontSize: 22, maxWidth: 560, lineHeight: 1.45, marginBottom: 40 }}>PSIRA registered. 3.2-minute average response time. 4 800+ protected properties across Johannesburg.</div>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#BE1E1E", fontSize: 32, fontWeight: 900, lineHeight: 1 }}>3.2 min</span>
            <span style={{ color: "#6E7D96", fontSize: 13, marginTop: 3 }}>Avg response time</span>
          </div>
          <div style={{ width: 1, height: 40, backgroundColor: "rgba(168,186,212,0.15)" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#BE1E1E", fontSize: 32, fontWeight: 900, lineHeight: 1 }}>4 800+</span>
            <span style={{ color: "#6E7D96", fontSize: 13, marginTop: 3 }}>Properties protected</span>
          </div>
          <div style={{ width: 1, height: 40, backgroundColor: "rgba(168,186,212,0.15)" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#BE1E1E", fontSize: 32, fontWeight: 900, lineHeight: 1 }}>24/7</span>
            <span style={{ color: "#6E7D96", fontSize: 13, marginTop: 3 }}>Armed response</span>
          </div>
        </div>
        {/* Bottom bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, backgroundColor: "rgba(190,30,30,0.4)" }} />
      </div>
    ),
    { ...size }
  );
}
