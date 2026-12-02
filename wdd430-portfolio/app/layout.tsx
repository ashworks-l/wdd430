
import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const siteUrl = "https://wdd430-zeta.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "My Portfolio",
    template: "%s | My Portfolio",
  },

  description:
    "Explore my web development portfolio, projects, skills, and experience with modern web technologies.",

  applicationName: "My Portfolio",

  keywords: [
    "web development",
    "portfolio",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "My Portfolio",
    title: "My Portfolio",
    description:
      "Explore my web development portfolio, projects, skills, and experience with modern web technologies.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "My Portfolio - Web Development",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "My Portfolio",
    description:
      "Explore my web development portfolio, projects, skills, and experience with modern web technologies.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
