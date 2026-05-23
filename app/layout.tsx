import type { Metadata } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://creator-launchpad.example"),
  title: "Creator Launchpad | Turn Your Creativity Into Income",
  description:
    "A premium creator cohort to master video editing, storytelling, freelancing, and personal branding.",
  keywords: [
    "creator economy",
    "video editing cohort",
    "content creation",
    "personal branding",
    "freelancing",
  ],
  openGraph: {
    title: "Creator Launchpad",
    description: "Stop scrolling. Start creating. Build skills that become income.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#050507] font-sans text-white">{children}</body>
    </html>
  );
}
