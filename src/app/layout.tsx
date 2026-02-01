import type { Metadata } from "next";
import { Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Md Ebrahim | Frontend Developer",
    template: "%s | Md Ebrahim",
  },
  description: "A professional portfolio showcasing high-performance web applications built with Next.js, Tailwind CSS, and Framer Motion.",
  keywords: ["Next.js", "React", "Tailwind CSS", "Frontend Developer", "Portfolio", "Md Ebrahim"],
  authors: [{ name: "Md Ebrahim" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-tutorial.vercel.app",
    title: "Md Ebrahim | Frontend Developer",
    description: "Building digital experiences with modern web technologies.",
    siteName: "Md Ebrahim Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Ebrahim | Frontend Developer",
    description: "Building digital experiences with modern web technologies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${caveat.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-background font-sans text-foreground text-xl transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <Navbar />
            {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
