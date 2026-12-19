import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_Thai } from "next/font/google";
import { cookies } from "next/headers";
import BrandHeader from "@/components/BrandHeader";
import EventSender from "@/components/EventSender";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { LANG_COOKIE, parseLanguage } from "@/i18n/language";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Geist has no Thai letters, so Thai text uses Noto Sans Thai (loaded the
// same way as Geist), and looks the same on every phone.
const notoThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai"],
});

export const metadata: Metadata = {
  title: "Kinrai",
  description: "Prototype: deciding where to eat in Bangkok",
};

// Colours the phone's browser bar to match the page background.
export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The language saved in the cookie (English if none yet).
  const lang = parseLanguage((await cookies()).get(LANG_COOKIE)?.value);

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${notoThai.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider initial={lang}>
          <EventSender />
          <BrandHeader />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
