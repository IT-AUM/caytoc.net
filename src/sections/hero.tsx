"use client";
import Container from "@/components/container";
import { stagger, variants } from "@/utils/animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden">
      {/* Background full-bleed */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1920&auto=format&fit=crop"
          alt="Phòng khám & bác sĩ đang thực hiện cấy tóc"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/45" />
        <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_10%_10%,rgba(0,169,206,.28),transparent)] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(800px_420px_at_90%_70%,rgba(255,105,0,.22),transparent)] opacity-60" />
      </div>

      <Container>
        <div className="relative flex min-h-[72vh] items-center py-16 md:min-h-[86vh]">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.55 }}
            className="max-w-3xl"
          >
            <motion.h1
              variants={variants}
              className="text-4xl font-extrabold leading-tight text-white md:text-6xl"
            >
              Giải pháp{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-orange-400 bg-clip-text text-transparent">
                cấy tóc
              </span>{" "}
              an toàn & hiệu quả
            </motion.h1>
            <motion.p
              variants={variants}
              className="mt-4 max-w-2xl text-white/90"
            >
              Khắc phục tình trạng hói đầu, tóc thưa với công nghệ tiên tiến
              nhất. Kết quả tự nhiên, bảo hành trọn đời.
            </motion.p>
            <motion.div
              variants={variants}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <a
                href="#tu-van"
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-orange-500 px-5 py-3 font-semibold text-white shadow-lg shadow-orange-500/20"
              >
                Tư vấn miễn phí ngay
              </a>
              <a
                href="#tu-van"
                className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-semibold text-white/90 backdrop-blur hover:bg-white/15"
              >
                Gọi tư vấn 24/7
              </a>
            </motion.div>
            <motion.div
              variants={variants}
              className="mt-10 grid max-w-lg grid-cols-3 gap-3 text-white"
            >
              {[
                { n: "15+", l: "Năm kinh nghiệm" },
                { n: "5000+", l: "Ca thành công" },
                { n: "98%", l: "Khách hài lòng" },
              ].map((k) => (
                <div
                  key={k.n}
                  className="rounded-xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur"
                >
                  <div className="text-2xl font-extrabold md:text-3xl">
                    {k.n}
                  </div>
                  <div className="text-xs text-white/80 md:text-sm">{k.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
