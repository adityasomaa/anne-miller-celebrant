import type { Metadata, Viewport } from "next";
import { Mulish, Playfair_Display } from "next/font/google";
import { ChatProvider } from "@/components/Chat";
import { PageTransition } from "@/components/PageTransition";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

// Playfair Display matched against the wordmark of her logo; Mulish for reading
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });
const mulish = Mulish({ variable: "--font-mulish", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://anne-miller-celebrant.vercel.app"),
  title: "Anne Miller Marriage Celebrant — Award-winning Perth Celebrant for Weddings & Elopements",
  description:
    "Perth marriage celebrant Anne Miller has married 1,000+ couples. Personal ceremonies, legal paperwork handled, weddings from $495, elopements and vow renewals. 5.0 on Google from 193 reviews.",
  openGraph: {
    title: "Anne Miller Marriage Celebrant, Perth",
    description: "Weddings, elopements and vow renewals in Perth. Check if Anne is free on your date and hold it online.",
    images: [{ url: "/images/hero.jpg", width: 1800, height: 1200 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ef",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${mulish.variable} is-loading antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <SmoothScroll>
          <PageTransition>
            <ChatProvider>{children}</ChatProvider>
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
