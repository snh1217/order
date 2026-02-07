import type { Metadata } from "next";
import "./globals.css";
import { ToastHost } from "@/components/ToastHost";
import { AppHeader } from "@/components/AppHeader";
import { fontMono, fontSans } from "@/app/fonts";

export const metadata: Metadata = {
  title: "원단 주문 데모",
  description: "원단 주문 입력/접수/조회 데모 (mock API)"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className={`${fontSans.variable} ${fontMono.variable} min-h-screen font-sans antialiased`}>
        <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10 2xl:max-w-7xl">
          <AppHeader />
          {children}
        </div>
        <ToastHost />
      </body>
    </html>
  );
}
