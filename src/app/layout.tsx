import type { Metadata } from "next";
import { CAPTAIN_PUBLICATION_PAUSED } from "@/lib/captain-publication";
import "./globals.css";

export const metadata: Metadata = {
  title: "FishWithLocals — Meet the captains who know the sea",
  description: CAPTAIN_PUBLICATION_PAUSED
    ? "Meet local fishing captains in Bar and Budva, Montenegro. Their profiles are available while trip offers are paused."
    : "Meet personally verified local fishing captains in Bar and Budva, Montenegro.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
