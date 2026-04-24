import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Whitepace SaaS landing page";
export const size = {
  width: 1200,
  height: 630
};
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
          justifyContent: "center",
          background: "linear-gradient(135deg, #043873 0%, #4f9cf9 100%)",
          color: "#ffffff",
          padding: "80px",
          fontFamily: "Arial"
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, marginBottom: 36 }}>Whitepace</div>
        <div style={{ fontSize: 86, fontWeight: 800, lineHeight: 1.02, maxWidth: 860 }}>
          Get More Done with Your Team
        </div>
        <div style={{ fontSize: 30, marginTop: 32, color: "#d8ecff", maxWidth: 760 }}>
          A clean SaaS landing page for collaborative project management.
        </div>
      </div>
    ),
    size
  );
}
