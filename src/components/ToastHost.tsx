"use client";

import { Toaster } from "sonner";

export function ToastHost() {
  return (
    <Toaster
      position="top-right"
      richColors
      toastOptions={{
        classNames: {
          toast: "bg-white/95 backdrop-blur border border-slate-200 shadow-card",
          title: "text-slate-900",
          description: "text-slate-600",
          actionButton: "bg-slate-900 text-white",
          cancelButton: "bg-slate-100 text-slate-900"
        }
      }}
    />
  );
}

