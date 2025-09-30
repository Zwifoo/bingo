import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mental Bingo - Magic Number Game",
  description: "Aplikasi permainan angka mental bingo dengan trik rahasia yang mengagumkan!",
  keywords: ["mental bingo", "game", "angka", "trik", "magic", "PWA"],
  authors: [{ name: "Mental Bingo Team" }],
  creator: "Mental Bingo Team",
  publisher: "Mental Bingo Team",
  manifest: "/manifest.json",
  metadataBase: new URL('https://mental-bingo.vercel.app'),
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Mental Bingo"
  },
  formatDetection: {
    telephone: false
  },
  openGraph: {
    type: "website",
    siteName: "Mental Bingo",
    title: "Mental Bingo - Magic Number Game",
    description: "Aplikasi permainan angka mental bingo dengan trik rahasia yang mengagumkan!",
    images: [
      {
        url: "/icon-512x512.svg",
        width: 512,
        height: 512,
        alt: "Mental Bingo Logo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Mental Bingo - Magic Number Game",
    description: "Aplikasi permainan angka mental bingo dengan trik rahasia yang mengagumkan!",
    images: ["/icon-512x512.svg"]
  },
  icons: {
    icon: [
      { url: "/icon-192x192.svg", sizes: "192x192", type: "image/svg+xml" },
      { url: "/icon-512x512.svg", sizes: "512x512", type: "image/svg+xml" }
    ],
    apple: [
      { url: "/icon-152x152.svg", sizes: "152x152", type: "image/svg+xml" }
    ]
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#7c3aed',
  colorScheme: 'dark light'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        {/* PWA Meta Tags */}
        <meta name="application-name" content="Mental Bingo" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Mental Bingo" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#7c3aed" />
        <meta name="msapplication-tap-highlight" content="no" />
        
        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/icon-152x152.svg" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icon-152x152.svg" />
        
        {/* Manifest */}
        <link rel="manifest" href="/manifest.json" />
        
        {/* Favicons */}
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        
        {/* Microsoft */}
        <meta name="msapplication-TileImage" content="/icon-144x144.svg" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
