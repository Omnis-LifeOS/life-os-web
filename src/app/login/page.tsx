import { Inbox, LayoutGrid, MessageSquareText, ShieldCheck, Target } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import loginDesk from "@/assets/login-desk.jpg";
import { Button } from "@/components/ui/button";

import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Đăng nhập — Omnis" };

const features = [
  { icon: Inbox, title: "Ghi nhận nhanh vào Inbox", text: "Phân loại về đúng khu vực chỉ với một chạm." },
  { icon: LayoutGrid, title: "7 Khu vực cuộc sống cân bằng", text: "Công việc, Học tập, Sức khỏe, Tài chính và Gia đình." },
  { icon: MessageSquareText, title: "Tổng kết cuối ngày & cuối tuần", text: "Rà soát việc quá hạn và giữ nhịp độ bền vững." },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 px-4 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Target className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="text-base font-semibold">Omnis</p>
              <p className="font-mono text-sm text-muted-foreground">Personal Life OS</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Chưa có không gian làm việc?</span>
            <Button type="button" variant="outline" className="text-sm">Tạo tài khoản</Button>
          </div>
        </header>

        <main className="flex flex-1 py-2">
          <div className="grid w-full overflow-hidden rounded-2xl border bg-background md:grid-cols-[5fr_7fr]">
            <section className="order-2 flex flex-col bg-neutral-900 p-6 text-white lg:p-10 md:order-1">
              <p className="flex w-fit items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 font-mono text-sm">
                <ShieldCheck className="size-3.5" /> Sage Control Room · v3.0
              </p>
              <h2 className="mt-3 text-2xl leading-snug lg:text-3xl font-bold">Một nhịp sống gọn gàng mỗi ngày.</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                Gom toàn bộ Inbox, Việc, Lịch hẹn, Dự án và 7 Khu vực cuộc sống về một nơi tĩnh lặng, không xao nhãng.
              </p>
              <Image src={loginDesk} alt="Bàn làm việc trước cửa sổ với những chậu cây nhỏ" preload sizes="(min-width: 768px) 600px, 100vw" className="mt-4 h-[clamp(140px,30vh,420px)] w-full rounded-xl object-cover object-[center_75%]" />
              <ul className="mt-4 mb-5 space-y-3">
                {features.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-white/10">
                      <Icon className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="text-xs text-neutral-300">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex justify-between gap-2 border-t border-white/10 pt-3 font-mono text-xs">
                <span>Dữ liệu riêng tư · Một chủ sở hữu</span>
                <span>UTC+7</span>
              </div>
            </section>

            <section className="order-1 flex items-center justify-center p-6 md:order-2 lg:p-12">
              <LoginForm />
            </section>
          </div>
        </main>

        <footer className="flex flex-wrap justify-between gap-2 py-5 text-sm text-muted-foreground">
          <p>Omnis Personal Life OS · Phiên bản 3.0</p>
          <nav className="flex gap-3">
            <a href="#" className="hover:underline">Quyền riêng tư</a>
            <a href="#" className="hover:underline">Bảo mật dữ liệu</a>
          </nav>
        </footer>
      </div>
    </div>
  );
}
