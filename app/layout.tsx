import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Misi's MiniStore — Curated Accessories for Everyone",
  description:
    "Jewellery, hair accessories, beauty picks and more — delivered to your door with love. Shop for her and for him.",
  openGraph: {
    title: "Misi's MiniStore",
    description: "Curated accessories for everyone who wants to shine",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#fffbfd] text-[#3a2535]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
