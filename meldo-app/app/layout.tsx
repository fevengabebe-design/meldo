import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meldo — Healthcare Staffing, Reimagined",
  description:
    "The platform where nurses find their best shifts, hospitals fill every position, and agencies grow their business — all in one place.",
  metadataBase: new URL("https://meldo.net"),
  openGraph: {
    title: "Meldo — Healthcare Staffing, Reimagined",
    description:
      "The platform where nurses find their best shifts, hospitals fill every position, and agencies grow their business — all in one place.",
    url: "https://meldo.net",
    siteName: "Meldo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meldo — Healthcare Staffing, Reimagined",
    description:
      "The platform where nurses find their best shifts, hospitals fill every position, and agencies grow their business — all in one place.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
