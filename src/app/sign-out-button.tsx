"use client";

import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

export function SignOutButton() {
  const router = useRouter();

  const [pending, setPending] = useState(false);

  async function signOut() {
    setPending(true);
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return (
    <Button type="button" variant="outline" disabled={pending} onClick={signOut}>
      {pending && <LoaderCircle className="animate-spin" />}
      {pending ? "Đang đăng xuất…" : "Đăng xuất"}
    </Button>
  );
}
