import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at top left, rgba(37,99,255,0.35), transparent 26%), radial-gradient(circle at 80% 18%, rgba(48,229,255,0.28), transparent 22%), radial-gradient(circle at 60% 78%, rgba(155,107,255,0.26), transparent 28%), linear-gradient(180deg, #050816 0%, #07111f 50%, #04070f 100%)",
          color: "#f8fbff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 40,
            borderRadius: 34,
            border: "1px solid rgba(255,255,255,0.1)",
            background:
              "linear-gradient(180deg, rgba(15,24,48,0.76), rgba(9,14,30,0.64))",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            width: "100%",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                  "linear-gradient(135deg, rgba(103,182,255,0.34), rgba(48,229,255,0.22), rgba(155,107,255,0.3))",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#0b1226",
                  color: "#ffffff",
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                N
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontSize: 36,
                  letterSpacing: "0.34em",
                  fontWeight: 700,
                }}
              >
                NEXA
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: 18,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "rgba(245,247,255,0.72)",
                }}
              >
                Automation
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 860 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                fontSize: 68,
                lineHeight: 1,
                fontWeight: 700,
              }}
            >
              <div>AI-сотрудники для заявок,</div>
              <div>звонков и клиентского сервиса</div>
            </div>
            <div
              style={{
                fontSize: 28,
                lineHeight: 1.45,
                color: "rgba(245,247,255,0.78)",
              }}
            >
              Чат-боты, голосовые ассистенты и автоматизация общения,
              которые работают 24/7 и помогают бизнесу отвечать быстрее.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
