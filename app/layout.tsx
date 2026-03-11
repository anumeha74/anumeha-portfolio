import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anumeha Jain — UX Researcher",
  description:
    "Rooted in curiosity, driven by clarity, a UX Researcher on an ever-curious quest!",
  metadataBase: new URL("https://anumehajain.com"),
  openGraph: {
    title: "Anumeha Jain — UX Researcher",
    description:
      "Rooted in curiosity, driven by clarity, a UX Researcher on an ever-curious quest!",
    url: "https://anumehajain.com",
    siteName: "Anumeha Jain",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anumeha Jain — UX Researcher",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anumeha Jain — UX Researcher",
    description:
      "Rooted in curiosity, driven by clarity, a UX Researcher on an ever-curious quest!",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${dmSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
