"use client";
import React from "react";

export default function Pill({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-slate-200 bg-slate-50 text-slate-700 ${
        className || ""
      }`}
    >
      {children}
    </span>
  );
}
