import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wamapipa Waste Management | Cleaner Environments, Better Futures",
  description: "Reliable residential, commercial and bulk waste collection. Request a collection with Wamapipa Waste Management.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}