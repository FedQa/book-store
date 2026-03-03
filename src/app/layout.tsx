import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";

export const metadata: Metadata = {
  title: "Book Store",
  description: "Search and save books",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col items-center justify-center h-screen w-screen">
        <Header />
        <main className="flex-1 w-full mx-auto flex items-center h-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
