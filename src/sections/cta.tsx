"use client";
import React, { useState } from "react";
import FullBleed from "@/components/full-bleed";
import Container from "@/components/container";

export default function CTA() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const form = e.currentTarget as HTMLFormElement;
      const data = Object.fromEntries(new FormData(form).entries());
      console.log("Lead submitted", data); // TODO: POST /api/lead
      alert("Đã gửi thông tin! Chúng tôi sẽ liên hệ trong 24h.");
      form.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="tu-van" className="p-0">
      <FullBleed className="bg-gradient-to-br from-cyan-600 to-indigo-700 py-16 md:py-20">
        <Container>
          <div className="grid items-start gap-10 md:grid-cols-2">
            <div className="text-white">
              <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Đặt lịch tư vấn{" "}
                <span className="bg-gradient-to-r from-cyan-200 to-orange-200 bg-clip-text text-transparent">
                  miễn phí
                </span>{" "}
                ngay hôm nay
              </h2>
              <p className="mt-3 max-w-lg text-white/90">
                Bác sĩ chuyên gia sẽ thăm khám và tư vấn phương án phù hợp nhất
                cho bạn. Hoàn toàn miễn phí, không ràng buộc.
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  { icon: "📞", t: "Hotline 24/7", d: "1900 1234 (miễn phí)" },
                  {
                    icon: "📍",
                    t: "Địa chỉ phòng khám",
                    d: "123 Đường Nguyễn Văn Cừ, Q.1, TP.HCM",
                  },
                  {
                    icon: "🕗",
                    t: "Giờ làm việc",
                    d: "8:00 – 20:00 (Thứ 2 – Chủ nhật)",
                  },
                ].map((i) => (
                  <li key={i.t} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20">
                      {i.icon}
                    </span>
                    <div>
                      <div className="text-sm font-semibold">{i.t}</div>
                      <div className="text-white/90">{i.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href="tel:19001234"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white shadow-lg shadow-emerald-500/20 hover:opacity-95"
              >
                <span>📲</span> Gọi tư vấn ngay
              </a>
            </div>

            <div>
              <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border border-white/20 bg-white p-6 text-slate-800 shadow-2xl md:p-8">
                <div className="mb-5 text-center">
                  <h3 className="text-xl font-bold text-slate-900 md:text-2xl">
                    Đăng ký tư vấn miễn phí
                  </h3>
                </div>
                <form
                  onSubmit={handleSubmit}
                  className="grid gap-4 md:grid-cols-2"
                >
                  <div>
                    <label
                      className="mb-1 block text-sm text-slate-700"
                      htmlFor="name"
                    >
                      Họ và tên *
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      placeholder="Nhập họ tên của bạn"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>
                  <div>
                    <label
                      className="mb-1 block text-sm text-slate-700"
                      htmlFor="phone"
                    >
                      Số điện thoại *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      required
                      placeholder="Nhập số điện thoại"
                      inputMode="tel"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-orange-400"
                    />
                  </div>
                  <div>
                    <label
                      className="mb-1 block text-sm text-slate-700"
                      htmlFor="age"
                    >
                      Tuổi
                    </label>
                    <input
                      id="age"
                      name="age"
                      placeholder="Tuổi"
                      inputMode="numeric"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>
                  <div>
                    <label
                      className="mb-1 block text-sm text-slate-700"
                      htmlFor="level"
                    >
                      Mức độ hói
                    </label>
                    <select
                      id="level"
                      name="level"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
                    >
                      <option>Chọn mức độ</option>
                      <option>I–II (nhẹ)</option>
                      <option>III–IV (trung bình)</option>
                      <option>V+ (nặng)</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label
                      className="mb-1 block text-sm text-slate-700"
                      htmlFor="time"
                    >
                      Thời gian mong muốn
                    </label>
                    <select
                      id="time"
                      name="time"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
                    >
                      <option>Chọn thời gian</option>
                      <option>Trong tuần (giờ hành chính)</option>
                      <option>Cuối tuần</option>
                      <option>Buổi tối</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label
                      className="mb-1 block text-sm text-slate-700"
                      htmlFor="note"
                    >
                      Ghi chú thêm
                    </label>
                    <textarea
                      id="note"
                      name="note"
                      rows={4}
                      placeholder="Mô tả tình trạng tóc hoặc câu hỏi của bạn..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400"
                    />
                    <div className="mt-1 text-right text-xs text-slate-400">
                      0/500 ký tự
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <button
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-orange-500 px-6 py-3 font-semibold text-white shadow-lg shadow-orange-500/20 disabled:opacity-60"
                    >
                      {submitting ? "Đang gửi…" : "Đặt lịch tư vấn miễn phí"}
                    </button>
                  </div>
                  <div className="md:col-span-2 text-center text-xs text-slate-500">
                    Thông tin của bạn được bảo mật tuyệt đối
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </FullBleed>
    </section>
  );
}
