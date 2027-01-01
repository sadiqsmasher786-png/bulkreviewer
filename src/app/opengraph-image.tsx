import { ImageResponse } from "next/og";

export const alt = "BulkReviewer | Reviews, SEO, Social Growth & Software Services";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0b1220 0%, #1e3a8a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-end", gap: "5px", height: "34px" }}>
              <div style={{ width: "8px", height: "14px", borderRadius: "4px", background: "white", opacity: 0.72 }} />
              <div style={{ width: "8px", height: "22px", borderRadius: "4px", background: "white", opacity: 0.88 }} />
              <div style={{ width: "8px", height: "32px", borderRadius: "4px", background: "white" }} />
            </div>
          </div>
          <div style={{ fontSize: "34px", fontWeight: 700 }}>BulkReviewer</div>
        </div>
        <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.1, maxWidth: "900px" }}>
          Grow trust, rankings, and revenue.
        </div>
        <div style={{ fontSize: "30px", color: "#93c5fd", marginTop: "28px", maxWidth: "820px", lineHeight: 1.4 }}>
          Google review growth systems from $300, technical and local SEO, organic social growth, app testing, and custom software.
        </div>
        <div style={{ display: "flex", gap: "16px", marginTop: "48px" }}>
          {["Verified delivery", "24/7 support", "Transparent pricing"].map((item) => (
            <div
              key={item}
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#dbeafe",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "999px",
                padding: "10px 22px",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
