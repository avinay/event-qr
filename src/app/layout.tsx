import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ContactQR",
  description: "Share and Scan Contact Cards",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="min-h-screen pb-24 relative overflow-hidden">
          {/* Background Ambient Glow */}
          <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10 opacity-50" />
          
          <div className="max-w-md mx-auto min-h-screen relative">
            {children}
          </div>
        </main>
        <BottomNav />
      </body>
    </html>
  );
}

