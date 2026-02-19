import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Namish Kumar Sahu | Full Stack Developer",
  description:
    "Portfolio of Namish Kumar Sahu — Full Stack Developer from Odisha, India. Experienced in System Design, Deployment, and building scalable software solutions.",
  keywords: [
    "Namish Kumar Sahu",
    "Full Stack Developer",
    "Portfolio",
    "Next.js",
    "React",
    "Node.js",
    "System Design",
  ],
  authors: [{ name: "Namish Kumar Sahu" }],
  openGraph: {
    title: "Namish Kumar Sahu | Full Stack Developer",
    description:
      "Full Stack Developer from Odisha, India. Building scalable end-to-end software solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
