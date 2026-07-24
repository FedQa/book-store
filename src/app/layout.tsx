import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import {AuthGuard} from "@/shared/ui/AuthGuard/AuthGuard";

export const metadata: Metadata = {
  title: "Book Store",
  description: "Search and save books",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body className="flex flex-col min-h-screen w-full">
        <Header />
        <main className="flex flex-1 items-center justify-center w-full">
          <AuthGuard>{children}</AuthGuard>
        </main>
        <Footer />
      </body>
    </html>
  );
}
