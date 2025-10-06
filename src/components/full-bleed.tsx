"use client";
import React from "react";

export default function FullBleed({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-[calc(50%-50vw)] w-screen ${className || ""}`}>
      {children}
    </div>
  );
}
