"use client";

import * as React from "react";

type Props = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
};

export function FormField({ id, label, required, hint, error, children }: Props) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-slate-900">
          {label}
        </label>
        <span
          className={
            required
              ? "rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-white"
              : "rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
          }
        >
          {required ? "필수" : "선택"}
        </span>
      </div>
      <div aria-describedby={describedBy}>{children}</div>
      {hint ? (
        <p id={hintId} className="text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

