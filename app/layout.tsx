import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "บัญชีผู้ใช้",
  description: "เข้าสู่ระบบและสมัครสมาชิก",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
