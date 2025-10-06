"use client";
import Pill from "@/components/pill";
import Section from "@/components/section";
import { motion } from "framer-motion";

export default function BeforeAfter() {
  return (
    <Section id="before-after">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold md:text-3xl text-slate-900">
            Thư viện Before / After
          </h2>
          <Pill>Ảnh mặc định demo</Pill>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <figure
              key={i}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={`https://images.unsplash.com/photo-1519415943484-9fa18778ea88?q=80&w=1200&auto=format&fit=crop`}
                alt={`Case ${i}`}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="flex items-center justify-between px-4 py-3 text-sm text-slate-600">
                <span>Case #{i}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">
                  6–12 tháng
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
