import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0f1e",
          borderRadius: 7,
        }}
      >
        <svg width="21" height="21" viewBox="0 0 30 30" fill="none">
          <path
            d="M8 20.5C8 20.5 10.5 21.5 13 19.5C15.5 17.5 14.5 14.5 17 12.5C19.5 10.5 22 11.5 22 11.5"
            stroke="#5b8bf5"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="22" cy="11.5" r="2.7" fill="#5b8bf5" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
