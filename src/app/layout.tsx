import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { StoreProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "CommuteCast — Predict Tomorrow's Commute",
  description: "AI-powered commute prediction for Indian metro commuters",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <Navbar />
          <main>{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}