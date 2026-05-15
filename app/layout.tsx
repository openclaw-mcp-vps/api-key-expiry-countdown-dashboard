import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Expiry Countdown Dashboard",
  description: "Visual countdown for all API key expirations. Centralized dashboard with automated renewal reminders and rotation scheduling for DevOps engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a92fab26-f014-41bd-88bd-e1161b7da809"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
