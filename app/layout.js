import Script from "next/script";
import "./globals.css";

export const metadata = {
  title: "White Dot Design Company — Interior & Spatial Design, Hyderabad",
  description:
    "White Dot Design Company is a boutique interior and spatial design studio in Hyderabad, founded by Nadella Prathyusha. 300+ interior projects for leading developers and homeowners, with luxury delivery extending to Italy and China.",
  metadataBase: new URL("https://www.whitedotdesigns.com/"),
  alternates: { canonical: "https://www.whitedotdesigns.com/" },
  icons: {
    icon: [{ url: "/assets/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: "/assets/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    title: "White Dot Design Company — Designing spaces, Defining lifestyles.",
    description:
      "Boutique interior and spatial design studio in Hyderabad. 300+ projects for leading developers and homeowners, with luxury delivery extending to Italy and China.",
    url: "https://www.whitedotdesigns.com/",
    images: ["https://www.whitedotdesigns.com/assets/og-image.jpg"],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "White Dot Design Company — Designing spaces, Defining lifestyles.",
    description:
      "Boutique interior and spatial design studio in Hyderabad. 300+ projects for leading developers and homeowners, with luxury delivery extending to Italy and China.",
    images: ["https://www.whitedotdesigns.com/assets/og-image.jpg"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "InteriorDesignStudio",
  name: "White Dot Design Company",
  image: "https://www.whitedotdesigns.com/assets/og-image.jpg",
  url: "https://www.whitedotdesigns.com/",
  telephone: "+91-9704155404",
  email: "hello@whitedotdesigns.com",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3rd Floor, Myscape Weave, Myscape Rd, Financial District, Nanakramguda",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500032",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 17.4193, longitude: 78.3489 },
  founder: { "@type": "Person", name: "Nadella Prathyusha" },
  sameAs: [
    "https://www.instagram.com/whitedotdesign",
    "https://www.linkedin.com/in/prathyushanadella-9062a8190/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body>
        {children}
        <Script src="/js/header-bottom-guard.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
