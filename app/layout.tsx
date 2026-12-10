import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-app",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans-app",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TrapGradien: Precision Air Quality Hardware and Android Control",
  description:
    "Control TG-S400 stationary HEPA purifiers and monitor AG-M120 portable air sensors in real time from Android.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="bg-stone text-ink font-sans antialiased selection:bg-emerald-tint selection:text-ink">
        {children}
      </body>
    </html>
  );
}
