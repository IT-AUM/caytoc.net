"use client";
import React from "react";
import Container from "@/components/container";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <Container className="flex items-center justify-between py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-cyan-500 to-orange-500" />
          <span className="text-lg font-bold tracking-tight text-slate-900">
            HairBank Clinic
          </span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {[
            { href: "#bac-si", label: "Bác sĩ" },
            { href: "#quy-trinh", label: "Quy trình" },
            { href: "#before-after", label: "Before/After" },
            { href: "#cam-ket", label: "Cam kết" },
            { href: "#tu-van", label: "Tư vấn" },
          ].map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              {i.label}
            </a>
          ))}
        </div>
        <a className="rounded-xl bg-grad-cta px-4 py-2 text-sm font-semibold text-white shadow-lg hover:opacity-95">
          Đặt lịch
        </a>
      </Container>
    </nav>
  );
}
