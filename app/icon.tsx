import { ImageResponse } from "next/og";

export const size = { width: 192, height: 192 };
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
          background: "linear-gradient(135deg, #0ea5e9 0%, #111827 100%)",
          color: "white",
          fontSize: 96,
          fontWeight: 800,
          fontFamily: "system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          letterSpacing: -2,
        }}
      >
        AR
      </div>
    ),
    size
  );
}
