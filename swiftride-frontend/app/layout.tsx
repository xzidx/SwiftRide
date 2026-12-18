import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SwiftRide Mobility AG",
  description: "Premium coach travel across Switzerland and Europe.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Rendered once here, so they stay mounted while pages change */}
        <Suspense fallback={<div className="h-[73px] border-b border-slate-200 bg-white" />}>
          <Navbar />
        </Suspense>
        <Suspense>{children}</Suspense>
        <Footer />
      </body>
    </html>
  );
}
