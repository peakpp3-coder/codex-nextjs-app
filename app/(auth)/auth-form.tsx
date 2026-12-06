"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, register } from "./actions";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const signingUp = mode === "register";
  const [error, action, pending] = useActionState(signingUp ? register : login, "");
  const title = signingUp ? "สมัครสมาชิก" : "เข้าสู่ระบบ";
  return (
    <main>
      <h1>{title}</h1>
      <form action={action}>
        <label htmlFor="email">อีเมล</label>
        <input id="email" name="email" type="email" autoComplete="username" maxLength={254} required />
        <label htmlFor="password">รหัสผ่าน</label>
        {signingUp && <small id="hint">ใช้รหัสผ่าน 12–128 ตัวอักษร</small>}
        <input id="password" name="password" type="password" required maxLength={128}
          minLength={signingUp ? 12 : undefined} aria-describedby={signingUp ? "hint" : undefined}
          autoComplete={signingUp ? "new-password" : "current-password"} />
        {error && <p role="alert">{error}</p>}
        <button disabled={pending}>{pending ? "กำลังดำเนินการ…" : title}</button>
      </form>
      <Link href={signingUp ? "/login" : "/register"}>
        {signingUp ? "มีบัญชีแล้ว? เข้าสู่ระบบ" : "ยังไม่มีบัญชี? สมัครสมาชิก"}
      </Link>
    </main>
  );
}
