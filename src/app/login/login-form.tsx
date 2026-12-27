"use client";

import { ArrowRight, ChevronRight, Eye, EyeOff, LoaderCircle, Lock, Mail, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";

const linkClass = "text-sm hover:underline";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    // Chặn submit mặc định để trang không tải lại.
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    if (!email || !password) {
      setError("Nhập email và mật khẩu.");
      return;
    }

    setPending(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(
        error.code === "invalid_credentials"
          ? "Email hoặc mật khẩu không đúng."
          : error.code === "email_not_confirmed"
            ? "Email chưa được xác nhận."
            : "Không đăng nhập được. Thử lại sau.",
      );
      setPending(false);
      return;
    }
    // Giữ pending để nút vẫn xoay cho đến khi trang mới hiện ra.
    setSuccess(true);
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="w-full max-w-md">
      <div className="inline-flex gap-1 rounded-xl bg-muted p-1">
        <Button type="button" variant="outline" aria-pressed="true" className="px-4 text-sm">
          Đăng nhập
        </Button>
        <Button type="button" variant="ghost" aria-pressed="false" className="px-4 text-sm text-muted-foreground">
          Đăng ký
        </Button>
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">Chào mừng trở lại</h1>
      <p className="mt-1 text-base text-muted-foreground">
        Đăng nhập để tiếp tục với Tổng quan hôm nay và 28 mục đang chờ trong Inbox.
      </p>

      {/* method="post": nếu bấm trước khi JS tải xong, mật khẩu không bị đưa lên URL. */}
      <form className="mt-4" method="post" onSubmit={signIn} aria-busy={pending}>
        <fieldset disabled={pending} className="min-w-0 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm">Email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="email" name="email" type="email" autoComplete="email" placeholder="minhanh@omnis.local" className="h-11 pl-10" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm">Mật khẩu</Label>
              <a href="#" className={linkClass}>Quên mật khẩu?</a>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="••••••••••••" className="h-11 px-10" />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                className="absolute top-1/2 right-1.5 -translate-y-1/2 active:not-aria-[haspopup]:-translate-y-1/2"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label className="text-sm font-normal text-muted-foreground">
              <Checkbox name="remember" defaultChecked className="rounded-full" />
              Ghi nhớ phiên trong 30 ngày
            </Label>
            <a href="#" className={linkClass}>Xem trạng thái hết phiên</a>
          </div>

          {error && (
            <p role="alert" className="text-sm text-destructive">{error}</p>
          )}

          <Button type="submit" disabled={pending} className="h-11 w-full">
            {success ? "Đang vào trang chủ…" : pending ? "Đang đăng nhập…" : "Đăng nhập"}
            {pending ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
          </Button>
        </fieldset>
      </form>

      <div className="my-5 flex items-center gap-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        hoặc truy cập nhanh
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <QuickAccess icon={<span className="text-sm font-semibold">MA</span>} title="Minh Anh" hint="Phiên mẫu đang mở" />
        <QuickAccess icon={<UserPlus className="size-4" />} title="Tài khoản mới" hint="Khởi tạo trong 30 giây" />
      </div>
    </div>
  );
}

function QuickAccess({ icon, title, hint }: { icon: React.ReactNode; title: string; hint: string }) {
  return (
    <button type="button" className="flex items-center gap-3 rounded-xl border p-3 text-left hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-xs text-muted-foreground">{hint}</span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
    </button>
  );
}
