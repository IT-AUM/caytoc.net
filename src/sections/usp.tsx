"use client";
import Container from "@/components/container";
import FullBleed from "@/components/full-bleed";
import { motion } from "framer-motion";
import { useMemo } from "react";

export default function USP() {
  const usp = useMemo(
    () => [
      {
        title: "An toàn tuyệt đối",
        desc: "Quy trình vô trùng nghiêm ngặt, thiết bị y tế hiện đại, đảm bảo không nhiễm trùng",
      },
      {
        title: "Bảo hành trọn đời",
        desc: "Cam kết bảo hành kết quả cấy tóc trọn đời, hỗ trợ chăm sóc và tái khám miễn phí",
      },
      {
        title: "Kết quả tự nhiên",
        desc: "Thiết kế đường tóc phù hợp khuôn mặt, mật độ và hướng mọc tự nhiên",
      },
      {
        title: "Không đau, nhanh chóng",
        desc: "Công nghệ FUE/DHI tiên tiến, ít xâm lấn, hồi phục nhanh",
      },
      {
        title: "Hỗ trợ 24/7",
        desc: "Đội ngũ tư vấn chuyên nghiệp sẵn sàng hỗ trợ khách hàng mọi lúc, mọi nơi",
      },
      {
        title: "Giá cả minh bạch",
        desc: "Báo giá chi tiết, không phát sinh chi phí; hỗ trợ trả góp 0% lãi suất",
      },
    ],
    []
  );

  return (
    <section id="cam-ket" className="p-0">
      <FullBleed className="bg-gradient-to-b from-[#2a66f0] to-[#1e52d8] py-16 md:py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mx-auto mb-10 max-w-3xl text-center text-white">
              <h2 className="text-2xl font-bold md:text-3xl">
                Cam kết & Ưu điểm vượt trội
              </h2>
              <p className="mt-2 text-white/90">
                Chúng tôi cam kết mang lại trải nghiệm tốt nhất và kết quả hoàn
                hảo cho mọi khách hàng
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {usp.map((u, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: i * 0.03,
                  }}
                  className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 text-white shadow-[0_10px_24px_rgba(2,6,23,0.12)] backdrop-blur"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-base font-semibold">
                    {["🔒", "♾️", "✨", "⚡️", "🕑", "💰"][i] || "★"}
                  </div>
                  <div>
                    <div className="font-semibold">{u.title}</div>
                    <p className="mt-1 text-sm text-white/90">{u.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 rounded-3xl border border-white/15 bg-white/10 p-6 shadow-xl backdrop-blur md:p-10">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div className="text-white">
                  <h3 className="text-xl font-extrabold md:text-2xl">
                    Chứng nhận & Giấy phép hoạt động
                  </h3>
                  <ul className="mt-5 space-y-3 text-white/90">
                    {[
                      "Giấy phép hoạt động của Bộ Y tế",
                      "Chứng chỉ ISO 9001:2015",
                      "Chứng nhận JCI quốc tế",
                      "Bảo hiểm trách nhiệm nghề nghiệp",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                          ✓
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1605870445919-8387109d231b?q=80&w=1200&auto=format&fit=crop"
                      alt="Chứng nhận & giấy phép"
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </FullBleed>
    </section>
  );
}
