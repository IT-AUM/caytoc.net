"use client";
import React, { useMemo } from "react";
import Section from "@/components/section";
import { motion } from "framer-motion";

export default function Process() {
  const steps = useMemo(
    () => [
      {
        t: "Thăm khám",
        d: "Định độ hói, đo mật độ nang, đánh giá vùng cho/nhận.",
      },
      { t: "Thiết kế hairline", d: "Phác thảo tỉ lệ hài hoà khuôn mặt." },
      {
        t: "Tách & bảo quản graft",
        d: "Tối ưu môi trường để tăng tỉ lệ sống.",
      },
      { t: "Cấy ghép", d: "Đặt graft đúng hướng mọc, mật độ hợp lý." },
      {
        t: "Chăm sóc & theo dõi",
        d: "Hồi phục, tái khám, bảo hành 12–24 tháng.",
      },
    ],
    []
  );

  return (
    <Section id="quy-trinh">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Quy trình cấy tóc chuẩn quốc tế
          </h2>
          <p className="mt-2 text-slate-600">
            5 bước thực hiện khoa học, đảm bảo an toàn tuyệt đối và kết quả tối
            ưu
          </p>
        </div>
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-cyan-200 via-slate-200 to-orange-200 md:block"
          />
          <ul className="space-y-10 md:space-y-16">
            {steps.map((s, i) => (
              <li
                key={i}
                className="relative md:grid md:grid-cols-2 md:items-center md:gap-10"
              >
                <span className="pointer-events-none absolute left-1/2 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500 ring-4 ring-white shadow md:block" />
                <div
                  className={i % 2 === 0 ? "md:col-start-1" : "md:col-start-2"}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_24px_rgba(2,6,23,0.06)]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-600 to-blue-600 text-sm font-bold text-white ring-2 ring-white shadow-md">
                        {(i + 1).toString().padStart(2, "0")}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">
                          {s.t}
                        </div>
                        <p className="mt-1 text-sm text-slate-600">{s.d}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </Section>
  );
}
