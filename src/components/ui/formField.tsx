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
      <div className="flex items-start justify-between gap-3">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <span>{label}</span>
          {required ? <span className="h-1.5 w-1.5 rounded-full bg-rose-500" aria-hidden="true" /> : null}
        </label>
        <span className={required ? "text-xs font-semibold text-rose-700" : "text-xs font-medium text-slate-500"}>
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
