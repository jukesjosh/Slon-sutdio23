import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site-config";

export const runtime = "edge";
export const alt = "Salon Niche";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #2D1F2D 0%, #3A2538 50%, #2D1F2D 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "20px",
              background: "linear-gradient(135deg, rgba(183,110,121,0.25), rgba(142,69,133,0.25))",
              border: "2px solid rgba(183,110,121,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
            }}
          >
            ✦
          </div>
          <span
            style={{
              fontSize: "64px",
              fontWeight: "bold",
              color: "#FFF8F0",
            }}
          >
            {siteConfig.business.name}
          </span>
        </div>
        <div
          style={{
            fontSize: "32px",
            color: "#B76E79",
            marginBottom: "20px",
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          {siteConfig.business.tagline}
        </div>
        <div style={{ fontSize: "20px", color: "rgba(255,248,240,0.5)" }}>
          {siteConfig.business.address}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            right: "0",
            height: "4px",
            background: "linear-gradient(90deg, #B76E79, #8E4585, #C4A0A8)",
          }}
        />
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
