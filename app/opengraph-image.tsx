import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, Registered Massage Therapist in Calgary & Lethbridge`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#1F3322",
          color: "#F5EEDC",
          fontFamily: "Georgia, serif",
        }}
      >
        <svg width="150" height="150" viewBox="0 0 100 100" fill="none">
          <path d="M22 78 A40 40 0 0 1 30 18" stroke="#F5EEDC" strokeWidth="3" strokeLinecap="round" />
          <path d="M78 78 A40 40 0 0 0 70 18" stroke="#F5EEDC" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 86 C33 85 24 70 27 52 C38 57 47 69 50 86Z" fill="#F5EEDC" />
          <path d="M50 86 C67 85 76 70 73 52 C62 57 53 69 50 86Z" fill="#F5EEDC" />
          <path d="M50 80 L50 34" stroke="#F5EEDC" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="50" cy="16" rx="3.2" ry="4.4" fill="#C9A04A" />
          <ellipse cx="50" cy="25" rx="3.2" ry="4.4" fill="#C9A04A" />
          <ellipse cx="44.5" cy="22" rx="3" ry="4" fill="#C9A04A" />
          <ellipse cx="55.5" cy="22" rx="3" ry="4" fill="#C9A04A" />
          <ellipse cx="44" cy="30" rx="3" ry="4" fill="#C9A04A" />
          <ellipse cx="56" cy="30" rx="3" ry="4" fill="#C9A04A" />
        </svg>
        <div style={{ fontSize: 110, marginTop: 10, letterSpacing: 2 }}>Jonglei</div>
        <div style={{ fontSize: 30, letterSpacing: 10, textTransform: "uppercase", opacity: 0.85 }}>
          Massage & Wellness
        </div>
        <div style={{ marginTop: 40, fontSize: 30, color: "#C9A04A" }}>
          Registered Massage Therapist · Calgary & Lethbridge · Direct billing
        </div>
      </div>
    ),
    size,
  );
}
