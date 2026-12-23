/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const OG_SIZE = { width: 1200, height: 630 };

const STACK_COLORS = [
  "#F06522",
  "#FF0101",
  "#7DCDCB",
  "#EAD51B",
  "#EE00AE",
  "#C600EE",
] as const;

const STEPPED_WIDTHS = ["100%", "84%", "68%", "54%", "40%", "28%"] as const;

let cachedAssetsPromise: Promise<{
  logoDarkUri: string | null;
  iconUri: string | null;
}> | null = null;

async function readAssetDataUri(relativePath: string): Promise<string | null> {
  try {
    const filePath = path.join(process.cwd(), "public", relativePath);
    const buffer = await readFile(filePath);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

function getBrandAssets() {
  if (!cachedAssetsPromise) {
    cachedAssetsPromise = Promise.all([
      readAssetDataUri("assets/logo/tcu-logo-dark.png"),
      readAssetDataUri("assets/logo/tcu-icon.png"),
    ]).then(([logoDarkUri, iconUri]) => ({ logoDarkUri, iconUri }));
  }
  return cachedAssetsPromise;
}

export async function renderTcuOgImage(sectionLabel: string, headline: string) {
  const { logoDarkUri, iconUri } = await getBrandAssets();
  const headlineSize =
    headline.length > 58 ? 44 : headline.length > 38 ? 50 : 56;
  const subline =
    headline.trim().toLowerCase() === siteConfig.tagline.trim().toLowerCase()
      ? "Brand management, social media, production, performance ads & AI creative studio in Chhatrapati Sambhajinagar, Pune, Mumbai & Nashik."
      : `${siteConfig.tagline} Studio in Chhatrapati Sambhajinagar, Pune, Mumbai & Nashik.`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        backgroundColor: "#F4F7FB",
        color: "#00112C",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top full-bleed 6-colour TCU Brand Stack ribbon */}
      <div style={{ display: "flex", width: "100%", height: "12px" }}>
        {STACK_COLORS.map((color) => (
          <div
            key={`top-${color}`}
            style={{ flex: 1, height: "100%", backgroundColor: color }}
          />
        ))}
      </div>

      {/* Main Centered Canvas */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 58px 46px 72px",
          position: "relative",
        }}
      >
        {/* Signature TCU Offset Layer 2 (Purple) */}
        <div
          style={{
            position: "absolute",
            top: "58px",
            left: "54px",
            right: "76px",
            bottom: "28px",
            borderRadius: "20px",
            backgroundColor: "#C600EE",
          }}
        />

        {/* Signature TCU Offset Layer 1 (Magenta) */}
        <div
          style={{
            position: "absolute",
            top: "49px",
            left: "63px",
            right: "67px",
            bottom: "37px",
            borderRadius: "20px",
            backgroundColor: "#EE00AE",
          }}
        />

        {/* Main Split Brand Card */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            position: "relative",
            borderRadius: "20px",
            border: "3px solid #00112C",
            backgroundColor: "#FFFFFF",
            overflow: "hidden",
          }}
        >
          {/* Left Content Panel */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "40px 44px",
              backgroundColor: "#FFFFFF",
            }}
          >
            {/* Header Row: Official TCU Logo + Section Pill */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {logoDarkUri ? (
                <img
                  src={logoDarkUri}
                  alt={siteConfig.name}
                  width={176}
                  height={45}
                  style={{ width: "176px", height: "45px" }}
                />
              ) : (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      backgroundColor: "#00112C",
                      color: "#FFFFFF",
                      padding: "8px 16px",
                      fontWeight: 900,
                      fontSize: "24px",
                      borderRadius: "8px",
                    }}
                  >
                    unit.
                  </div>
                  <span
                    style={{
                      fontSize: "20px",
                      fontWeight: 800,
                      color: "#00112C",
                    }}
                  >
                    {siteConfig.name}
                  </span>
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#EEF3FA",
                  border: "2px solid #0466D1",
                  borderRadius: "999px",
                  padding: "8px 18px",
                  fontSize: "14px",
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#0466D1",
                }}
              >
                {sectionLabel}
              </div>
            </div>

            {/* Headline & Positioning */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                marginTop: "8px",
                marginBottom: "8px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: "14px",
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#0466D1",
                }}
              >
                CREATIVE · BRAND MANAGEMENT · PRODUCTION
              </div>

              <div
                style={{
                  display: "flex",
                  fontSize: `${headlineSize}px`,
                  fontWeight: 900,
                  lineHeight: 1.08,
                  letterSpacing: "-0.025em",
                  color: "#00112C",
                }}
              >
                {headline}
              </div>

              <div
                style={{
                  display: "flex",
                  fontSize: "19px",
                  fontWeight: 600,
                  lineHeight: 1.35,
                  color: "#475569",
                }}
              >
                {subline}
              </div>
            </div>

            {/* Bottom Contact & Domain Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "2px solid rgba(0, 17, 44, 0.12)",
                paddingTop: "18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "999px",
                    backgroundColor: "#0466D1",
                  }}
                />
                <span
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#00112C",
                    letterSpacing: "-0.01em",
                  }}
                >
                  www.thecreativeunit.in
                </span>
              </div>

              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#475569",
                }}
              >
                {siteConfig.contact.phoneDisplay}
              </span>
            </div>
          </div>

          {/* Right Deep Navy Brand Panel */}
          <div
            style={{
              width: "286px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "40px 32px",
              backgroundColor: "#00112C",
              color: "#FFFFFF",
              borderLeft: "3px solid #00112C",
            }}
          >
            {/* Emblem + Est Badge */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {iconUri ? (
                <img
                  src={iconUri}
                  alt="TCU Emblem"
                  width={76}
                  height={76}
                  style={{
                    width: "76px",
                    height: "76px",
                    borderRadius: "18px",
                    border: "2px solid rgba(255, 255, 255, 0.22)",
                  }}
                />
              ) : null}
              <div
                style={{
                  display: "flex",
                  fontSize: "13px",
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#B0FB24",
                }}
              >
                EST. 2026 · INDIA
              </div>
            </div>

            {/* Stepped Brand Spectrum Bars */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                width: "100%",
              }}
            >
              {STACK_COLORS.map((color, idx) => (
                <div
                  key={`step-${color}`}
                  style={{
                    height: "11px",
                    width: STEPPED_WIDTHS[idx],
                    borderRadius: "999px",
                    backgroundColor: color,
                  }}
                />
              ))}
            </div>

            {/* Footer Origin Tag */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                borderTop: "1px solid rgba(255, 255, 255, 0.16)",
                paddingTop: "16px",
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#94A3B8",
                }}
              >
                RETAIL &amp; BRAND UNIT
              </span>
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                Maharashtra · Growth Studio
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    OG_SIZE
  );
}
