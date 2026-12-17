import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fishwithlocals.me"),
  applicationName: "FishWithLocals",
  title: "FishWithLocals — Local fishing experiences in Montenegro",
  description: "Discover local captains, coastal fishing and authentic experiences in Montenegro. Contact hosts directly, with no platform booking commission.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
