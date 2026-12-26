import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberWatch Canada | Canadian Cyber Threat Monitor",
  description: "A public Canadian cyber threat awareness dashboard."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
