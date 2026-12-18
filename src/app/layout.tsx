import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kinrai",
  description: "Prototype: deciding where to eat in Bangkok",
};

// Colours the phone's browser bar to match the page background.
export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Brand header on every screen. Not a link, so participants can't
            wander off to the owner page by accident. */}
        <header className="mx-auto flex w-full max-w-md items-baseline gap-2 px-5 pb-2 pt-5">
          <span className="text-xl font-extrabold tracking-tight text-accent">Kinrai</span>
          <span className="text-sm text-stone-500">กินไรดี? · the eternal question</span>
        </header>
        {children}
      </body>
    </html>
  );
}
