import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const { personal } = portfolioConfig;

  const portrait = personal.portraitPath
    ? await readFile(join(process.cwd(), "public", personal.portraitPath))
    : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 80% 20%, #1e293b 0%, #050608 65%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              border: "2px solid #38bdf8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#38bdf8",
            }}
          >
            {portrait ? (
              // ImageResponse renders a standalone image outside the browser.
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" width={52} height={52} style={{ borderRadius: 12 }}
                src={`data:image/jpeg;base64,${portrait.toString("base64")}`} />
            ) : personal.monogram}
          </div>
          <span style={{ fontSize: "22px", color: "#94a3b8" }}>
            Portfolio · {personal.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            {personal.name.toUpperCase()}
          </div>
          <div style={{ fontSize: "34px", color: "#38bdf8", fontWeight: 600 }}>
            {personal.title}
          </div>
          <div style={{ fontSize: "24px", color: "#cbd5e1", maxWidth: "850px" }}>
            {personal.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#64748b",
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: "24px",
          }}
        >
          <span>Vedam School of Technology · Ajeenkya DY Patil University</span>
          <span>Next.js · Three.js · Full-Stack & AI</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
