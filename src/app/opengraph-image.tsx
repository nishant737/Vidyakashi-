import { ImageResponse } from "next/og";
import { guideUpdated } from "@/data/alvas";
import { site } from "@/data/site";

// The preview card shown when the site is shared (WhatsApp, Facebook, X, LinkedIn).
// Pages without their own opengraph-image use this one.
export const alt = "Alva's School, Moodbidri: a parent's guide by Vidyakashi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fffbf2",
          color: "#1b1f5e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 20, height: 20, borderRadius: 999, background: "#f07c12" }} />
          {site.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Alva&rsquo;s School, Moodbidri
          </div>
          <div style={{ width: 360, height: 12, marginTop: 18, borderRadius: 999, background: "#f6c843" }} />
          <div style={{ marginTop: 36, fontSize: 38, lineHeight: 1.3, color: "rgba(27,31,94,0.75)" }}>
            A parent&rsquo;s guide: SSLC &amp; PU results, sports, culture, the founder and admissions
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(27,31,94,0.6)" }}>
          <span>{site.url.replace("https://", "")}</span>
          <span>Updated {guideUpdated}</span>
        </div>
      </div>
    ),
    size,
  );
}
