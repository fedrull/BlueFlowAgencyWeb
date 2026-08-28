import { ImageResponse } from "next/og";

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
          background: "#0a0f1e",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "rgba(255,255,255,0.06)",
            }}
          >
            <svg width="46" height="46" viewBox="0 0 30 30" fill="none">
              <path
                d="M8 20.5C8 20.5 10.5 21.5 13 19.5C15.5 17.5 14.5 14.5 17 12.5C19.5 10.5 22 11.5 22 11.5"
                stroke="#5b8bf5"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="22" cy="11.5" r="2.1" fill="#5b8bf5" />
            </svg>
          </div>
          <div style={{ display: "flex", marginLeft: 20, fontSize: 42, fontWeight: 600 }}>
            <span style={{ display: "flex", color: "#ffffff" }}>BlueFlow</span>
            <span style={{ display: "flex", color: "rgba(255,255,255,0.45)", marginLeft: 10 }}>
              Agency
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: 56,
            maxWidth: 920,
            fontSize: 54,
            fontWeight: 600,
            lineHeight: 1.15,
          }}
        >
          <span style={{ display: "flex", color: "#ffffff", marginRight: 14 }}>
            Turn Ad Spend Into
          </span>
          <span style={{ display: "flex", color: "#5b8bf5" }}>More Leads &amp; Booked Jobs</span>
        </div>

        <div style={{ display: "flex", marginTop: 32, fontSize: 26, color: "rgba(255,255,255,0.5)" }}>
          Google Ads &amp; Meta Ads for local service businesses
        </div>
      </div>
    ),
    { ...size },
  );
}
