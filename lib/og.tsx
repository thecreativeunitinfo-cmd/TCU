import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const OG_SIZE = { width: 1200, height: 630 };

export function renderTcuOgImage(sectionLabel: string, headline: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#070709",
          color: "#F5F5F0",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          borderBottom: "12px solid #002157",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                backgroundColor: "#FFFFFF",
                color: "#000000",
                padding: "10px 20px",
                fontWeight: 900,
                fontSize: "28px",
                letterSpacing: "-0.03em",
              }}
            >
              unit.
            </div>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#B8C2D9",
              }}
            >
              {siteConfig.name}
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#EAD51B",
            }}
          >
            {sectionLabel}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              maxWidth: "1000px",
            }}
          >
            {headline}
          </div>
          <div style={{ fontSize: "22px", color: "#B0B6C6" }}>
            {siteConfig.positioning}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "0px", width: "320px", height: "10px" }}>
            <div style={{ flex: 1, backgroundColor: "#F06522" }} />
            <div style={{ flex: 1, backgroundColor: "#FF0000" }} />
            <div style={{ flex: 1, backgroundColor: "#7DCDCB" }} />
            <div style={{ flex: 1, backgroundColor: "#EAD51B" }} />
            <div style={{ flex: 1, backgroundColor: "#C600EE" }} />
          </div>
          <div style={{ fontSize: "18px", color: "#B8C2D9" }}>
            Chhatrapati Sambhajinagar · Pune · Mumbai · Nashik
          </div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
