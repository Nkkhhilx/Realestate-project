import { redirect } from "next/navigation";
import { requireCurrentDbUser } from "@/lib/auth";

export default async function DashboardPage() {
  const user = await requireCurrentDbUser();

  if (user.role === "ADMIN") {
    redirect("/dashboard/admin");
  }

  if (user.role === "AGENT") {
    redirect("/dashboard/agent");
  }

  redirect("/dashboard/user");
}
