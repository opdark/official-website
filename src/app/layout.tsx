import type { Metadata } from "next";
import { barlow, barlowCondensed, jetbrainsMono } from "./fonts";
import messages from "@/messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: messages.common.siteName,
  description: messages.metadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-body bg-frost-white text-near-black">
        {children}
      </body>
    </html>
  );
}
