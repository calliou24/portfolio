import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const title = "Alexis Ortega — Full Stack Developer";
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0ea5e9 0%, #111827 100%)",
          color: "white",
          fontSize: 64,
          fontWeight: 800,
          fontFamily: "system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          textAlign: "center",
          letterSpacing: -1,
        }}
      >
        {title}
      </div>
    ),
    {
      ...size,
    }
  );
}
