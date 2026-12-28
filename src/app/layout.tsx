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
  description: "Advanced Personal Portfolio of Dulnindu Saranga - Software Engineering Undergraduate, Full-Stack Developer, and AI Enthusiast.",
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
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground flex flex-col selection:bg-accent/30 selection:text-primary">
        <ThemeProvider>
          <LoadingScreen />
          <ScrollToTop />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
