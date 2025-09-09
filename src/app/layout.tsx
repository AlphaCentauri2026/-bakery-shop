import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "./components/Navigation";
import ScrollAnimations from "./components/ScrollAnimations";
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
  title: "Sweet Delights Bakery | Freshly Baked Artisan Goods",
  description: "Award-winning artisanal bakery in Sweet Town crafting fresh breads, pastries, and custom cakes daily. Traditional methods, premium ingredients, online ordering available.",
  keywords: "bakery, fresh bread, pastries, cakes, artisanal, custom cakes, sourdough, croissants, wedding cakes, bakery shop, Sweet Town",
  authors: [{ name: "Sweet Delights Bakery" }],
  creator: "Sweet Delights Bakery",
  publisher: "Sweet Delights Bakery",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://sweetdelightsbakery.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Sweet Delights Bakery | Freshly Baked Artisan Goods",
    description: "Award-winning artisanal bakery crafting fresh breads, pastries, and custom cakes daily with traditional methods and premium ingredients.",
    url: "https://sweetdelightsbakery.com",
    siteName: "Sweet Delights Bakery",
    images: [
      {
        url: "/images/website assets/Bright_and_inviting_artisan_bakery_interior_0.jpg",
        width: 1200,
        height: 630,
        alt: "Sweet Delights Bakery interior showcasing fresh baked goods",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sweet Delights Bakery | Freshly Baked Artisan Goods",
    description: "Award-winning artisanal bakery crafting fresh breads, pastries, and custom cakes daily.",
    images: ["/images/website assets/Bright_and_inviting_artisan_bakery_interior_0.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/manifest.json",
  category: "food",
};


function Footer() {
  return (
    <footer className="bg-foreground text-background relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="absolute top-1/4 right-0 w-24 h-24 bg-secondary rounded-full translate-x-12"></div>
        <div className="absolute bottom-0 left-1/3 w-20 h-20 bg-accent rounded-full -translate-x-10 translate-y-10"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 text-primary">🍞 Sweet Delights Bakery</h3>
            <p className="text-secondary/80 mb-6 leading-relaxed max-w-md">
              Crafting artisanal breads, pastries, and cakes with traditional methods and premium ingredients.
              Every item baked fresh daily with love and care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-secondary/20 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                📘
              </a>
              <a href="#" className="w-10 h-10 bg-secondary/20 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                📷
              </a>
              <a href="#" className="w-10 h-10 bg-secondary/20 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                🐦
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary">📍 Visit Us</h4>
            <address className="text-secondary/80 not-italic space-y-2">
              <p>123 Bakery Street<br />
              Sweet Town, ST 12345</p>
              <p className="font-medium text-primary">(555) 123-BAKE</p>
            </address>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary">🕒 Hours</h4>
            <div className="text-secondary/80 space-y-1">
              <p><span className="font-medium">Mon-Fri:</span> 7AM - 6PM</p>
              <p><span className="font-medium">Saturday:</span> 8AM - 5PM</p>
              <p><span className="font-medium">Sunday:</span> 8AM - 5PM</p>
            </div>
          </div>
        </div>

        <div className="divider"></div>

        <div className="text-center">
          <p className="text-secondary/60 text-sm">
            &copy; 2024 Sweet Delights Bakery. All rights reserved. |
            <a href="#" className="text-primary hover:text-accent transition-colors ml-1">Privacy Policy</a> |
            <a href="#" className="text-primary hover:text-accent transition-colors ml-1">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ScrollAnimations />
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
