"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export const Button = React.forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "primary", type = "button", ...props },
  ref
) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold tracking-tight transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 disabled:pointer-events-none disabled:opacity-50";
  const variants: Record<NonNullable<Props["variant"]>, string> = {
    primary:
      "bg-slate-900 text-white shadow-sm hover:bg-slate-800 active:bg-slate-900/95",
    secondary:
      "bg-white/80 text-slate-900 border border-slate-200/80 shadow-sm hover:bg-white active:bg-slate-50",
    ghost: "bg-transparent text-slate-900 hover:bg-slate-900/5"
  };
  return (
    <button ref={ref} type={type} className={cn(base, variants[variant], className)} {...props} />
  );
});
