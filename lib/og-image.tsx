import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ogSize } from "@/lib/og-meta";

// ImageResponse não lê variáveis CSS; estes valores espelham os tokens de app/globals.css.
const colors = {
  bg: "#f6f4ef",
  text: "#15171a",
  textMuted: "#565b63",
  accent: "#1f4fd8",
};

export async function renderOgImage() {
  const [serif, sans, sansBold] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/SourceSerif4-SemiBold.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Medium.ttf")),
    readFile(join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: colors.bg,
          color: colors.text,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: "-0.01em" }}>
          NEXDROP<span style={{ color: colors.accent }}>.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ width: 96, height: 8, borderRadius: 4, background: colors.accent, marginBottom: 36 }} />
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Source Serif 4", fontSize: 68, lineHeight: 1.12, letterSpacing: "-0.01em" }}>
            <span>Sites profissionais para negócios de serviço.</span>
            <span>No ar em 1 a 3 dias.</span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 28, color: colors.textMuted }}>
          Feitos para o celular, com contato direto pelo WhatsApp.
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Source Serif 4", data: serif, style: "normal", weight: 600 },
        { name: "Geist", data: sans, style: "normal", weight: 500 },
        { name: "Geist", data: sansBold, style: "normal", weight: 700 },
      ],
    },
  );
}
