"use client";
import React, { useState } from "react";
import Section from "@/components/section";

const reviews = [
  {
    rating: 5,
    quote:
      "Ở tuổi này tôi nghĩ không thể có tóc đẹp nữa. Nhưng sau khi cấy tóc, tôi trông trẻ hơn 10 tuổi. Cảm ơn đội ngũ bác sĩ đã giúp tôi lấy lại tự tin.",
    name: "Anh Văn Thành",
    meta: "45 tuổi • Hải Phòng",
    method: "Phương pháp: FUE",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
  },
  {
    rating: 5,
    quote:
      "Đường chân tóc mới rất tự nhiên, chụp nghiêng không lộ. Quy trình gọn gàng và chăm sóc hậu phẫu rõ ràng.",
    name: "Bạn Minh",
    meta: "27 tuổi • Hà Nội",
    method: "Phương pháp: DHI",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    rating: 5,
    quote:
      "Mình chọn vì có bảo hành và bác sĩ kinh nghiệm. Sau 1 năm kết quả vẫn ổn định.",
    name: "Anh Huy",
    meta: "40 tuổi • TP.HCM",
    method: "Phương pháp: FUE",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
];

export default function Testimonial() {
  const [reviewIdx, setReviewIdx] = useState(0);

  return (
    <Section id="testimonial">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
          Khách hàng nói gì về chúng tôi
        </h2>
        <p className="mt-2 text-slate-600">
          Hàng nghìn khách hàng đã tin tưởng và hài lòng với dịch vụ của chúng
          tôi
        </p>
      </div>
      <div className="relative mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_30px_60px_rgba(2,6,23,0.08)] md:p-10">
          <div className="mb-3 flex items-center justify-center gap-0.5 text-amber-400">
            {Array.from({ length: reviews[reviewIdx].rating }).map((_, i) => (
              <span key={i}>★</span>
            ))}
          </div>
          <p className="mx-auto max-w-2xl text-center text-slate-700">
            “{reviews[reviewIdx].quote}”
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <img
              src={reviews[reviewIdx].avatar}
              alt={reviews[reviewIdx].name}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="text-center md:text-left">
              <div className="font-semibold text-slate-900">
                {reviews[reviewIdx].name}
              </div>
              <div className="text-xs text-slate-500">
                {reviews[reviewIdx].meta} • {reviews[reviewIdx].method}
              </div>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setReviewIdx(i)}
                aria-label={`Chuyển đến đánh giá ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === reviewIdx
                    ? "bg-cyan-600"
                    : "bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
        <button
          onClick={() =>
            setReviewIdx((p) => (p - 1 + reviews.length) % reviews.length)
          }
          aria-label="Trước"
          className="absolute left-[-20px] top-1/2 hidden -translate-y-1/2 rounded-full bg-white p-2 text-slate-700 shadow ring-1 ring-slate-200 hover:shadow-md md:block"
        >
          ←
        </button>
        <button
          onClick={() => setReviewIdx((p) => (p + 1) % reviews.length)}
          aria-label="Sau"
          className="absolute right-[-20px] top-1/2 hidden -translate-y-1/2 rounded-full bg-white p-2 text-slate-700 shadow ring-1 ring-slate-200 hover:shadow-md md:block"
        >
          →
        </button>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-6 text-center md:grid-cols-4">
        {[
          { n: "5000+", l: "Khách hàng hài lòng" },
          { n: "98%", l: "Tỷ lệ thành công" },
          { n: "15+", l: "Năm kinh nghiệm" },
          { n: "24/7", l: "Hỗ trợ khách hàng" },
        ].map((k) => (
          <div
            key={k.n}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="text-2xl font-extrabold text-cyan-700 md:text-3xl">
              {k.n}
            </div>
            <div className="text-xs text-slate-500 md:text-sm">{k.l}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
