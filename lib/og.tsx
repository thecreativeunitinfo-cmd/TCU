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

const STEPPED_STRIPES = [
  { color: "#F06522", width: "100%" },
  { color: "#FF0101", width: "86%" },
  { color: "#7DCDCB", width: "72%" },
  { color: "#EAD51B", width: "58%" },
  { color: "#EE00AE", width: "44%" },
  { color: "#C600EE", width: "30%" },
] as const;

interface OgResources {
  logoLightUri: string | null;
  antonFont: ArrayBuffer | null;
  montserratSemiBold: ArrayBuffer | null;
  montserratBold: ArrayBuffer | null;
}

let cachedResourcesPromise: Promise<OgResources> | null = null;

async function readBuffer(filePath: string): Promise<ArrayBuffer | null> {
  try {
    const buffer = await readFile(filePath);
    return buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength
    );
  } catch {
    return null;
  }
}

async function readLogoDataUri(): Promise<string | null> {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "assets",
      "logo",
      "tcu-logo-light.png"
    );
    const buffer = await readFile(filePath);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

function getOgResources(): Promise<OgResources> {
  if (!cachedResourcesPromise) {
    cachedResourcesPromise = Promise.all([
      readLogoDataUri(),
      readBuffer(path.join(process.cwd(), "lib", "fonts", "Anton-Regular.ttf")),
      readBuffer(
        path.join(process.cwd(), "lib", "fonts", "Montserrat-SemiBold.ttf")
      ),
      readBuffer(
        path.join(process.cwd(), "lib", "fonts", "Montserrat-Bold.ttf")
      ),
    ]).then(
      ([logoLightUri, antonFont, montserratSemiBold, montserratBold]) => ({
        logoLightUri,
        antonFont,
        montserratSemiBold,
        montserratBold,
      })
    );
  }
  return cachedResourcesPromise;
}

export async function renderTcuOgImage(sectionLabel: string, headline: string) {
  const { logoLightUri, antonFont, montserratSemiBold, montserratBold } =
    await getOgResources();

  const words = headline.trim().toUpperCase().split(/\s+/).filter(Boolean);
  const accentWordCount = words.length >= 4 ? 2 : words.length >= 2 ? 1 : 0;
  const splitIndex = Math.max(0, words.length - accentWordCount);
  const headlineSize =
    headline.length > 58 ? 50 : headline.length > 36 ? 58 : 68;
  const isTagline =
    headline.trim().toLowerCase() === siteConfig.tagline.trim().toLowerCase();
  const subline = isTagline
    ? "Brand management, social growth, cinematography, paid media & AI production across Maharashtra."
    : `${siteConfig.tagline} Studio in Chhatrapati Sambhajinagar, Pune, Mumbai, Nashik, Jalgaon & Buldhana.`;

  const displayFamily = antonFont ? "Anton" : "sans-serif";
  const bodyFamily =
    montserratSemiBold || montserratBold ? "Montserrat" : "sans-serif";

  const fonts: NonNullable<
    ConstructorParameters<typeof ImageResponse>[1]
  >["fonts"] = [];
  if (antonFont) {
    fonts.push({
      name: "Anton",
      data: antonFont,
      weight: 400,
      style: "normal",
    });
  }
  if (montserratSemiBold) {
    fonts.push({
      name: "Montserrat",
      data: montserratSemiBold,
      weight: 600,
      style: "normal",
    });
  }
  if (montserratBold) {
    fonts.push({
      name: "Montserrat",
      data: montserratBold,
      weight: 700,
      style: "normal",
    });
  }

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#00112C",
        color: "#FFFFFF",
        fontFamily: bodyFamily,
        position: "relative",
      }}
    >
      {/* Top 4px Electric Blue accent rule */}
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "4px",
          backgroundColor: "#0466D1",
        }}
      />

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "46px 64px 36px 64px",
        }}
      >
        {/* Top Row: Section Tag + Domain Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span
              style={{
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#B0FB24",
              }}
            >
              {sectionLabel}
            </span>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#94A3B8",
              }}
            >
              · EST. 2026
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              border: "1.5px solid rgba(255, 255, 255, 0.22)",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              padding: "9px 20px",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "999px",
                backgroundColor: "#B0FB24",
              }}
            />
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.02em",
                color: "#FFFFFF",
              }}
            >
              www.thecreativeunit.in
            </span>
          </div>
        </div>

        {/* Middle Focal Display Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginTop: "8px",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              rowGap: "6px",
              fontFamily: displayFamily,
              fontSize: `${headlineSize}px`,
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "0.02em",
              maxWidth: "1060px",
            }}
          >
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                style={{
                  color: idx >= splitIndex ? "#B0FB24" : "#FFFFFF",
                  marginRight: idx < words.length - 1 ? "16px" : "0px",
                }}
              >
                {word}
              </span>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "20px",
              fontWeight: 600,
              lineHeight: 1.4,
              color: "#B7C6DE",
              maxWidth: "960px",
            }}
          >
            {subline}
          </div>
        </div>

        {/* Bottom Brand Showcase Row: Official White-on-Navy OG Logo + Studio Contact */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          {logoLightUri ? (
            <img
              src={logoLightUri}
              alt={siteConfig.name}
              width={329}
              height={84}
              style={{ width: "329px", height: "84px" }}
            />
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  fontSize: "24px",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: "#FFFFFF",
                }}
              >
                <span>The</span>
                <span>Creative</span>
              </div>
              <div
                style={{
                  display: "flex",
                  backgroundColor: "#FFFFFF",
                  color: "#000000",
                  padding: "10px 22px",
                  fontWeight: 700,
                  fontSize: "34px",
                }}
              >
                unit.
              </div>
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "6px",
              paddingBottom: "6px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#94A3B8",
              }}
            >
              CHHATRAPATI SAMBHAJINAGAR · PUNE · MUMBAI · NASHIK · JALGAON ·
              BULDHANA
            </span>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              {`${siteConfig.contact.phoneDisplay} · ${siteConfig.contact.email}`}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Brand Guidelines 6-Layer Stepped Stripes */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          width: "100%",
        }}
      >
        {STEPPED_STRIPES.map((stripe) => (
          <div
            key={`base-${stripe.color}`}
            style={{
              display: "flex",
              width: stripe.width,
              height: "5px",
              backgroundColor: stripe.color,
            }}
          />
        ))}
      </div>
    </div>,
    {
      ...OG_SIZE,
      ...(fonts.length > 0 ? { fonts } : {}),
    }
  );
}

export { STACK_COLORS };
