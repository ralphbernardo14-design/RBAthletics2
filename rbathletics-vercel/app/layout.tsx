import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RB Athletics | Personal Training",
  description: "Mentor-style coaching. Real results. Strong community.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
