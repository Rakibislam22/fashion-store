import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth";
import DashboardShell from "@/components/DashboardShell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let session = null;
  try {
    session = await getServerSession();
  } catch {
    session = null;
  }

  if (!session) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return <DashboardShell user={session.user}>{children}</DashboardShell>;
}
