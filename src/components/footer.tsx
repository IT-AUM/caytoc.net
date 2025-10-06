"use client";
import React from "react";
import Container from "@/components/container";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-slate-200 bg-white">
      <Container>
        <div className="grid gap-8 py-12 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-cyan-500 to-orange-500" />
              <span className="text-lg font-bold text-slate-900">
                HairBank Clinic
              </span>
            </div>
            <p className="text-sm text-slate-600">
              Phòng khám cấy tóc thẩm mỹ – định hướng tự nhiên, an toàn, bền
              vững.
            </p>
          </div>
          <div>
            <div className="mb-2 font-semibold text-slate-900">Liên hệ</div>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>Hotline: 09xx xxx xxx</li>
              <li>Email: hello@hairbank.vn</li>
              <li>Địa chỉ: 123 Nguyễn Trãi, Hà Nội</li>
            </ul>
          </div>
          <div>
            <div className="mb-2 font-semibold text-slate-900">Pháp lý</div>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>Số giấy phép hoạt động: 12/GP-XXX</li>
              <li>Chứng chỉ hành nghề: 01/CCHN-BS Long</li>
            </ul>
          </div>
          <div>
            <div className="mb-2 font-semibold text-slate-900">
              Hồ sơ bác sĩ
            </div>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>
                <a href="#" className="hover:underline">
                  Thông tin BS. Nguyễn Hoàng Long
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Bằng cấp – Chứng chỉ
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Ca điển hình
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} HairBank Clinic. All rights reserved.
      </div>
    </footer>
  );
}
