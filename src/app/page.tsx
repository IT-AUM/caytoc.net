"use client";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import BeforeAfter from "@/sections/before-after";
import CTA from "@/sections/cta";
import Doctors from "@/sections/doctors";
import Hero from "@/sections/hero";
import Process from "@/sections/process";
import Testimonial from "@/sections/testimonial";
import USP from "@/sections/usp";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen scroll-smooth bg-gradient-to-b from-white via-slate-50 to-white text-slate-800">
      {/* Decorative accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-6rem] h-64 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,169,206,0.13),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[-8rem] right-[-10rem] h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,105,0,0.12),transparent_60%)] blur-2xl" />
      </div>

      <Navbar />
      <Hero />
      <Doctors />
      <Process />
      <BeforeAfter />
      <USP />
      <Testimonial />
      <CTA />
      <Footer />
    </main>
  );
}
