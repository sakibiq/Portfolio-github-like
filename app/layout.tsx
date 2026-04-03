import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MASTERJUDAH — Joshua Thadi",
  description: "Phantom Programmer | Incognito Coder. Behind the screen, beyond the scene.",
  keywords: ["Joshua Thadi", "MASTERJUDAH", "portfolio", "developer", "AI", "ML", "Python"],
  authors: [{ name: "Joshua Thadi" }],
  openGraph: {
    title: "MASTERJUDAH — Joshua Thadi",
    description: "Phantom Programmer | Incognito Coder. Behind the screen, beyond the scene.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="grid-bg" />
        <div className="glow-orb" style={{ width: 600, height: 600, background: "#58a6ff", top: -200, left: -200 }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: "#bc8cff", bottom: 100, right: -100 }} />
        {children}
      </body>
    </html>
  );
}
