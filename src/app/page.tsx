import { redirect } from "next/navigation";
import { Suspense } from "react";

import { createClient } from "@/lib/supabase-server";

import { SignOutButton } from "./sign-out-button";

async function Account() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");

  return <p className="text-muted-foreground">Đã đăng nhập: {data.claims.email}</p>;
}

export default function Page() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-bold">Omnis</h1>
      <Suspense fallback={<p className="text-muted-foreground">Đang tải…</p>}>
        <Account />
      </Suspense>
      <SignOutButton />
    </main>
  );
}
