import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import WelcomeModal from "@/components/WelcomeModal";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "10K Hour Tracker - Path to Mastery",
  description: "Track your journey to 10,000 hours of mastery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>
        <Providers>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header />
              <main className="flex-1 overflow-y-auto p-6">
                {children}
              </main>
            </div>
          </div>
          <WelcomeModal />
        </Providers>
      </body>
    </html>
  );
}
