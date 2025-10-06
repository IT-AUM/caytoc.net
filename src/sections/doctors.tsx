"use client";
import React from "react";
import Section from "@/components/section";
import { motion } from "framer-motion";
import { variants } from "@/utils/animation";

export default function Doctors() {
  return (
    <Section id="bac-si" className="pt-0">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={variants}
      >
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
            Đội ngũ bác sĩ hàng đầu
          </h2>
          <p className="mt-3 text-slate-600">
            Được đào tạo chuyên sâu tại các trung tâm y tế hàng đầu thế giới,
            cam kết mang lại kết quả tốt nhất cho khách hàng
          </p>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Collage */}
          <div className="order-2 md:order-1">
            <div className="relative mx-auto h-[380px] max-w-[560px] sm:h-[420px] md:h-[480px]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute left-2 top-8 w-[62%] sm:left-4 sm:w-[58%]"
              >
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-1 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=1200&auto=format&fit=crop"
                    alt="Bác sĩ chân dung"
                    className="aspect-[3/4] w-full rounded-2xl object-cover"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30, rotate: 4 }}
                whileInView={{ opacity: 1, x: 0, rotate: 2 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
                className="absolute right-0 top-0 w-[48%] sm:w-[44%]"
              >
                <div className="rotate-2 overflow-hidden rounded-3xl border border-slate-200 bg-white p-1 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=900&auto=format&fit=crop"
                    alt="Bác sĩ trong phòng khám"
                    className="aspect-[4/5] w-full rounded-2xl object-cover"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30, rotate: -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                className="absolute bottom-0 left-1/2 w-[56%] -translate-x-1/2"
              >
                <div className="-rotate-2 overflow-hidden rounded-3xl border border-slate-200 bg-white p-1 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1584467735867-5f9d6d4cd392?q=80&w=1000&auto=format&fit=crop"
                    alt="Bác sĩ thao tác"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h3 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
              Bác sĩ Nguyễn Văn Minh
            </h3>
            <div className="mt-1 text-sm font-semibold text-cyan-700 md:text-base">
              Chuyên gia cấy tóc hàng đầu Việt Nam
            </div>
            <ul className="mt-6 space-y-4">
              {[
                {
                  t: "Chứng chỉ quốc tế",
                  d: "Chứng chỉ FUE & DHI từ Thổ Nhĩ Kỳ, Hàn Quốc",
                },
                {
                  t: "Kinh nghiệm",
                  d: "15+ năm, thực hiện hơn 5000 ca cấy tóc thành công",
                },
                { t: "Đào tạo", d: "Thạc sĩ Y khoa – Đại học Y Hà Nội" },
              ].map((i) => (
                <li key={i.t} className="flex items-start gap-3">
                  <span className="mt-1.5 inline-block h-2 w-2 rounded-full bg-cyan-500" />
                  <div>
                    <div className="font-semibold text-slate-900">{i.t}</div>
                    <p className="text-slate-600">{i.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-4">
              {[
                { n: "5000+", l: "Ca phẫu thuật" },
                { n: "98%", l: "Tỷ lệ thành công" },
              ].map((k) => (
                <div
                  key={k.n}
                  className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xl"
                >
                  <div className="text-2xl font-extrabold text-slate-900 md:text-3xl">
                    {k.n}
                  </div>
                  <div className="text-xs text-slate-500 md:text-sm">{k.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
