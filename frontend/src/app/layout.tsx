import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/store/StoreProvider";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuickBite — Food Delivery",
  description:
    "Order delicious food online and get it delivered fast. Browse our menu, add to cart, and track your order in real time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-zinc-950 text-white`}>
        <StoreProvider>
          <Navbar />
          <div className="min-h-[calc(100vh-64px)]">{children}</div>
        </StoreProvider>
      </body>
    </html>
  );
}
