import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans-app",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono-app",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TrapGradien: Air Quality Monitoring and Purifier Control",
  description:
    "Control TG-S400 stationary HEPA purifiers and monitor AG-M120 portable air sensors in real time from Android.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="bg-canvas text-ink font-sans antialiased selection:bg-accent-tint selection:text-ink">
        {children}
      </body>
    </html>
  );
}
