import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import ScrollToTop from "@/components/ScrollToTop";
import LoadingScreen from "@/components/LoadingScreen";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dulnindu Saranga | Software Engineer",
  description: "Official portfolio of Dulnindu Saranga (W. K. Dulnindu Saranga / Dulla.404) — Associate Software Support Engineer (IE) at Spil Labs & Software Engineering Undergraduate.",
  metadataBase: new URL("https://dulnindu123.github.io/advanced-portfolio/"),
  alternates: {
    canonical: "https://dulnindu123.github.io/advanced-portfolio/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  keywords: ["Dulnindu Saranga", "Dulla.404", "Software Engineer", "Full-Stack Developer", "IoT", "Next.js", "Portfolio", "Sri Lanka"],
  authors: [{ name: "Dulnindu Saranga", url: "https://github.com/dulnindu123" }],
  openGraph: {
    title: "Dulnindu Saranga | Software Engineer",
    description: "Software Engineering Undergraduate building backend systems, IoT solutions and modern web apps.",
    url: "https://dulnindu123.github.io/advanced-portfolio/",
    siteName: "Dulnindu Saranga",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dulnindu Saranga | Software Engineer",
    description: "Software Engineering Undergraduate building backend systems, IoT solutions and modern web apps.",
  },
  icons: {
    icon: "./images/dulla404-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dulnindu Saranga",
    alternateName: ["W. K. Dulnindu Saranga", "Dulla.404"],
    url: "https://dulnindu123.github.io/advanced-portfolio/",
    image: "https://dulnindu123.github.io/advanced-portfolio/images/profile.png",
    jobTitle: "Associate Software Support Engineer (IE)",
    worksFor: {
      "@type": "Organization",
      name: "Spil Labs",
    },
    alumniOf: [
      "University of Westminster",
      "Informatics Institute of Technology (IIT)",
      "Ananda College, Colombo 10",
    ],
    sameAs: [
      "https://github.com/dulnindu123",
      "https://www.linkedin.com/in/wkdsar",
      "https://www.instagram.com/dulla.404",
      "https://x.com/dulnindu",
      "https://www.youtube.com/@Dulla-i7b",
      "https://web.facebook.com/dulnindu.saranga.7/",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground flex flex-col selection:bg-accent/30 selection:text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <LoadingScreen />
          <ScrollToTop />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
