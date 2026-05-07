import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/providers/AuthProvider";
import ThemeProvider from "@/components/providers/ThemeProvider";
import ToastProvider from "@/components/providers/ToastProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "NeuroScan — AI-Powered Brain Tumor Detection",
  description:
    "Advanced deep learning system for detecting and classifying brain tumors from MRI scans. Detect gliomas, meningiomas, and pituitary tumors with high accuracy.",
  keywords: [
    "brain tumor detection",
    "MRI analysis",
    "AI medical imaging",
    "glioma",
    "meningioma",
    "pituitary tumor",
    "deep learning",
    "ResNet50V2",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-screen w-full font-sans bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
        <AuthProvider>
          <ThemeProvider>
            {children}
            <ToastProvider />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
