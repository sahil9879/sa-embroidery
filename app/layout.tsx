import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { DesktopScaler } from "@/components/desktop-scaler";
import { Chatbot } from "@/components/chatbot";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

// Mobile par bhi laptop wala hi design same to same dikhega
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${site.name} — Embroidery Factory`,
  description:
    "SA Embroidery: sports jerseys, garments, logos and caps embroidered at factory rates in Lahore.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DesktopScaler>
          <Header />
          <main>{children}</main>
          <Footer />
        </DesktopScaler>
        <Chatbot />
      </body>
    </html>
  );
}