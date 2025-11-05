import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Hollister Fall/Winter Feedback Program",
  description: "Mobile-first quiz funnel for Hollister's $500 Fall/Winter Program"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
