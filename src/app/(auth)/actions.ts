import { redirect } from "next/navigation";
import { loginSchema, registerSchema } from "@/lib/validators";
import { orders, users } from "@/db/schema";
import { db } from "@/db/drizzle";
import bcrypt from "bcryptjs";
import { and, eq, isNull, sql } from "drizzle-orm";
import { setAuthCookie, signSession } from "@/lib/auth";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export async function registerAction(formData: FormData) {
  "use server";
  const ip = await getClientIp();
  const rl = await rateLimit(`auth-register:${ip}`, 5, 900);
  if (!rl.success) redirect("/register?error=limited");
  const parsed = registerSchema.safeParse({ name: formData.get("name"), email: formData.get("email"), phone: formData.get("phone"), password: formData.get("password") });
  if (!parsed.success) redirect("/register?error=invalid");
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, parsed.data.email)).limit(1);
  if (existing) redirect("/register?error=exists");
  const hashed = await bcrypt.hash(parsed.data.password, 12);
  const [user] = await db.insert(users).values({ name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone || null, hashedPassword: hashed, role: "client", isActive: true }).returning();
  const normalizedEmail = parsed.data.email.trim().toLowerCase();
  await db.update(orders).set({ userId: user.id, updatedAt: new Date() }).where(and(isNull(orders.userId), sql`lower(${orders.customerEmail}) = ${normalizedEmail}`));
  const token = await signSession({ userId: user.id, email: user.email, role: "client" });
  await setAuthCookie(token);
  redirect("/account");
}

export async function loginAction(formData: FormData) {
  "use server";
  const ip = await getClientIp();
  const rl = await rateLimit(`auth-login:${ip}`, 10, 900);
  if (!rl.success) redirect("/login?error=limited");
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) redirect("/login?error=invalid");
  const [user] = await db.select().from(users).where(eq(users.email, parsed.data.email)).limit(1);
  if (!user || !user.isActive || !(await bcrypt.compare(parsed.data.password, user.hashedPassword))) redirect("/login?error=invalid");
  const token = await signSession({ userId: user.id, email: user.email, role: user.role === "admin" ? "admin" : "client" });
  await setAuthCookie(token);
  redirect(user.role === "admin" ? "https://hq.bulkreviewer.com/dashboard" : "/account");
}
