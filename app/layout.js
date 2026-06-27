import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  metadataBase: new URL("https://www.wypozyczalniasmogorzow.pl"),
  title: "Wypo�yczalnia Smogorz�w - boxy dachowe, baga�niki i przyczepki",
  description:
    "Wynajem box�w dachowych, baga�nik�w rowerowych na hak, belek i przyczepek. Smogorz�w 63, 28-130 Stopnica. Monta� gratis.",
  openGraph: {
    title: "Wypo�yczalnia Smogorz�w",
    description:
      "Boxy dachowe, baga�niki rowerowe na hak, belki i przyczepki na wynajem. Monta� gratis.",
    url: "https://www.wypozyczalniasmogorzow.pl",
    siteName: "Wypo�yczalnia Smogorz�w",
    images: [
      {
        url: "/gallery/box-dachowy-tyl.jpg",
        width: 1200,
        height: 630,
        alt: "Samoch�d z boxem dachowym",
      },
    ],
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wypo�yczalnia Smogorz�w",
    description:
      "Boxy dachowe, baga�niki rowerowe na hak, belki i przyczepki na wynajem. Monta� gratis.",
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
