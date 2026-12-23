import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gathered by Ward & Co.",
  description: "Good food. Full tables. Everyday moments.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
