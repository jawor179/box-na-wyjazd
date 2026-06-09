import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  metadataBase: new URL("https://www.wypozyczalniasmogorzow.pl"),
  title: "Wypożyczalnia Smogorzów - boxy dachowe, bagażniki i przyczepki",
  description:
    "Wynajem boxów dachowych, bagażników rowerowych na hak, belek i przyczepek. Smogorzów 63, 28-130 Stopnica. Montaż gratis.",
  openGraph: {
    title: "Wypożyczalnia Smogorzów",
    description:
      "Boxy dachowe, bagażniki rowerowe na hak, belki i przyczepki na wynajem. Montaż gratis.",
    url: "https://www.wypozyczalniasmogorzow.pl",
    siteName: "Wypożyczalnia Smogorzów",
    images: [
      {
        url: "/gallery/box-dachowy-tyl.jpg",
        width: 1200,
        height: 630,
        alt: "Samochód z boxem dachowym",
      },
    ],
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wypożyczalnia Smogorzów",
    description:
      "Boxy dachowe, bagażniki rowerowe na hak, belki i przyczepki na wynajem. Montaż gratis.",
    images: ["/gallery/box-dachowy-tyl.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
