import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormSave — Never Lose Form Data Again",
  description: "Automatically saves form inputs as you type, recovers data after crashes or refreshes, and syncs across all your devices."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="421790c1-e59c-42af-9886-6302b9a12594"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
