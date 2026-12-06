"use server";

import { CredentialsSignin } from "next-auth";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { Prisma } from "@/generated/prisma/client";
import { readCredentials } from "@/lib/credentials";
import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";

export async function register(_previous: string, form: FormData) {
  const data = readCredentials(form.get("email"), form.get("password"));
  if (!data || data.password.length < 12) {
    return "กรอกอีเมลให้ถูกต้อง และใช้รหัสผ่าน 12–128 ตัวอักษร";
  }
  const passwordHash = await hashPassword(data.password);
  try {
    await prisma.user.create({ data: { email: data.email, passwordHash } });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return "อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ";
    }
    throw error;
  }
  redirect("/login");
}

export async function login(_previous: string, form: FormData): Promise<string> {
  try {
    return await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof CredentialsSignin) return "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
    throw error;
  }
}

export async function logout() {
  await signOut({ redirectTo: "/" });
}
