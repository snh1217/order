import type { Metadata } from "next";
import "./globals.css";
import { ToastHost } from "@/components/ToastHost";

export const metadata: Metadata = {
  title: "원단 주문 데모",
  description: "원단 주문 입력/접수/조회 데모 (mock API)"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 md:px-6">
          {children}
        </div>
        <ToastHost />
      </body>
    </html>
  );
}

