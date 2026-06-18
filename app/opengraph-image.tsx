import { ImageResponse } from "next/og";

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
          alignItems: "center",
          background:
            "linear-gradient(135deg, #fbfaf6 0%, #e8f0f4 52%, #f4ead8 100%)",
          color: "#17191c",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: 72,
          width: "100%"
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column"
          }}
        >
          <div
            style={{
              color: "#8a6a34",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 6,
              textTransform: "uppercase"
            }}
          >
            Aether Airways
          </div>
          <div
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 104,
              lineHeight: 0.95,
              marginTop: 24,
              maxWidth: 900
            }}
          >
            Elevating the Art of Travel.
          </div>
        </div>
      </div>
    ),
    size
  );
}
