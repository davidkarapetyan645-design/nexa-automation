import type { Metadata } from "next";
import { Exo_2, Manrope } from "next/font/google";
import "./globals.css";

const exo = Exo_2({
  variable: "--font-exo",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexa-automation.ai",
  ),
  applicationName: "NEXA Automation",
  title: {
    default: "NEXA Automation | AI-автоматизация заявок, звонков и клиентского сервиса",
    template: "%s | NEXA Automation",
  },
  description:
    "NEXA Automation внедряет AI-чат-ботов, голосовых ассистентов и автоматизацию общения с клиентами, чтобы бизнес отвечал быстрее, продавал больше и работал 24/7.",
  keywords: [
    "AI автоматизация",
    "чат-боты для бизнеса",
    "голосовой AI ассистент",
    "автоматизация заявок",
    "обработка звонков AI",
    "NEXA Automation",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "NEXA Automation",
    title: "NEXA Automation",
    description:
      "AI-сотрудники для заявок, звонков, записей и клиентской поддержки 24/7.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXA Automation",
    description:
      "AI-автоматизация общения с клиентами, которая снижает нагрузку на команду и ускоряет продажи.",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/brand/nexa-mark.svg",
    shortcut: "/brand/nexa-mark.svg",
    apple: "/brand/nexa-mark.svg",
  },
};

export const viewport = {
  themeColor: "#050816",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${exo.variable} ${manrope.variable} antialiased`}>
        <div className="relative isolate min-h-screen">{children}</div>
      </body>
    </html>
  );
}
