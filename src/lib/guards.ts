import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("https://hq.bulkreviewer.com");
  return session;
}

export async function requireClient() {
  const session = await getSession();
  if (!session || session.role !== "client") redirect("/login");
  return session;
}
