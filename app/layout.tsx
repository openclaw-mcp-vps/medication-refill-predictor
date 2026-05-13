import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedRefill — Predict When You'll Run Out of Medications",
  description: "Track medication usage patterns, predict refill dates, and get alerts before you run out. Never miss a refill again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fbb58cb6-73fe-44d4-96da-fe7058944c28"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
