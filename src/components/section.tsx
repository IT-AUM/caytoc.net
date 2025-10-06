"use client";
import React from "react";
import Container from "@/components/container";

export default function Section({
  id,
  className,
  children,
  containerClass,
}: {
  id?: string;
  className?: string;
  containerClass?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative py-16 md:py-24 ${className || ""}`}>
      <Container className={containerClass}>{children}</Container>
    </section>
  );
}
