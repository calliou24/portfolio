import type { Metadata, Viewport } from "next";
import { instrumentSans } from "./fonts";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alexisreyes.dev";
const siteName = "Alexis Reyes";
const siteTitle = "Alexis Reyes — Full Stack Developer";
const siteDescription =
  "Full Stack Developer specializing in modern web apps, performance, and UX. Portfolio, services, experience, and contact information.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Alexis Reyes",
  },
  description: siteDescription,
  keywords: [
    "Alexis Reyes",
    "Full Stack Developer",
    "Software Engineer",
    "Web Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "Zustand",
    "Embla Carousel",
    "Portfolio",
    "Desarrollador Full Stack",
    "Desarrollador Web",
  ],
  authors: [{ name: "Alexis Reyes" }],
  creator: "Alexis Reyes",
  publisher: "Alexis Reyes",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    siteName,
    locale: "en_US",
    alternateLocale: ["es_MX", "es_ES"],
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
};

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.className} antialiased flex flex-col items-center`}
      >
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Alexis Reyes',
              description: siteDescription,
              url: siteUrl,
              jobTitle: 'Full Stack Developer',
              '@id': `${siteUrl}#person`,
              image: `${siteUrl}/opengraph-image`,
              email: 'mailto:oretagalexis@gmail.com',
              telephone: '+525616371209',
              sameAs: [
                'https://github.com/calliou24',
                'https://www.linkedin.com/in/angel-alexis-ortega-reyes-2156b6225/',
              ],
              knowsAbout: [
                'React',
                'Next.js',
                'TypeScript',
                'Node.js',
                'Web Performance',
                'UX/UI',
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: siteName,
              url: siteUrl,
              inLanguage: 'en',
              potentialAction: {
                '@type': 'ContactAction',
                target: `${siteUrl}#contact`,
                name: 'Contact Alexis',
              },
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
