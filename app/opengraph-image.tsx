export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt =
  "Institute for Artificial Psychology — Understanding Artificial Intelligence on Its Own Terms. Advancing Behavioral Science Beyond Biology.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FAF9F5",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#252B28",
        }}
      >
        <div style={{ fontSize: 30, color: "#294C40", letterSpacing: 1 }}>Institute for Artificial Psychology</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 900 }}>
            Understanding Artificial Intelligence on Its Own Terms.
          </div>
          <div style={{ marginTop: 28, fontSize: 38, fontStyle: "italic", color: "#294C40" }}>
            Advancing Behavioral Science Beyond Biology.
          </div>
          <div style={{ marginTop: 32, height: 2, width: 160, background: "#A58B62" }} />
        </div>
      </div>
    ),
    size,
  );
}
