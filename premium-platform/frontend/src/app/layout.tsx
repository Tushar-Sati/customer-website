import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dinesh Electronics — LED TV Repair & Chip Level Repair | Ghaziabad",
  description:
    "Expert LED TV repair & chip level repair service in Ghaziabad by Dinesh. Samsung, LG, Sony, Mi — all brands serviced. 5.0★ Google Rating, 90-day warranty, doorstep service. Call +91 98991 47254.",
  keywords: [
    "TV repair Ghaziabad",
    "LED TV repair near me",
    "chip level repair Ghaziabad",
    "Samsung TV repair Ghaziabad",
    "LG TV repair Ghaziabad",
    "Sony TV repair",
    "TV technician Sadarpur",
    "Dinesh Electronics",
    "TV repair Noida",
    "doorstep TV repair Ghaziabad",
    "OLED QLED repair",
  ],
  openGraph: {
    title: "Dinesh Electronics — LED TV Repair & Chip Level Repair | Ghaziabad",
    description: "Expert TV repair by Dinesh. 5.0★ Google Rating, 90-day warranty, genuine parts. Ghaziabad & Delhi NCR. Call +91 98991 47254.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
