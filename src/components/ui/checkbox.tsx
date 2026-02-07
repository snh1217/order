"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

export function Checkbox({ id, label, className, ...props }: Props) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "group flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/70 px-3 py-2 text-sm text-slate-900 shadow-sm transition hover:bg-white",
        className
      )}
    >
      <input
        id={id}
        type="checkbox"
        className="peer h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900/20"
        {...props}
      />
      <span className="leading-5 font-medium">{label}</span>
    </label>
  );
}
