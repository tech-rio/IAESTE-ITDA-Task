import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IAESTE LC JECRC | International Technical Internships & Exchange",
  description:
    "IAESTE LC JECRC at JECRC University, Jaipur connects students with international technical, scientific, and professional internships across the globe.",
  keywords: [
    "IAESTE",
    "IAESTE LC JECRC",
    "JECRC University",
    "International Internships",
    "Student Exchange",
    "Technical Internships",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans selection:bg-primary/15 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
