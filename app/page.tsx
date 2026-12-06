import Link from "next/link";
import { Suspense } from "react";
import { auth } from "@/auth";
import { logout } from "./(auth)/actions";

async function Account() {
  const session = await auth();
  if (!session?.user) {
    return <nav><Link href="/login">เข้าสู่ระบบ</Link><Link href="/register">สมัครสมาชิก</Link></nav>;
  }
  return (
    <>
      <p>{session.user.email}</p>
      <form action={logout}><button>ออกจากระบบ</button></form>
    </>
  );
}

export default function Home() {
  return (
    <main>
      <h1>บัญชีผู้ใช้</h1>
      <Suspense fallback={<p>กำลังโหลดบัญชี…</p>}><Account /></Suspense>
    </main>
  );
}
