import type { Metadata } from "next";
import { Anton, Signika, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

// Display headings (tall, condensed)
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

// Handwritten accent (hero poster)
const script = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

// Body text
const signika = Signika({
  subsets: ["latin"],
  variable: "--font-signika",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vimal | Software Developer",
  description:
    "Portfolio of Vimal, a Software Developer based in Bengaluru building modern web applications, backend systems, APIs and real-world software products.",
  keywords: [
    "Vimal",
    "Software Developer",
    "Bengaluru",
    "React",
    "Node.js",
    "Django",
    "Python",
    "Full Stack Developer",
    "Backend Developer",
    "Web Applications",
    "Portfolio",
  ],
  authors: [{ name: "Vimal" }],
  openGraph: {
    title: "Vimal | Software Developer",
    description:
      "Software Developer building modern web applications, backend systems and real-world software products in Bengaluru, India.",
    type: "website",
    locale: "en_US",
    siteName: "Vimal — Software Developer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vimal | Software Developer",
    description:
      "Software Developer building modern web applications, backend systems and real-world software products in Bengaluru, India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${signika.variable} ${jetbrainsMono.variable} ${script.variable}`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-[#f2f2f2] font-sans antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
