import { requireRole } from "@/lib/auth";
import { getAllUsers } from "@/lib/db-service";
import DashboardUsersClient from "@/components/DashboardUsersClient";

export const dynamic = "force-dynamic";

export default async function DashboardUsersPage() {
  const { session } = await requireRole(["admin"]);
  const users = await getAllUsers();

  return (
    <DashboardUsersClient
      users={users}
      currentUserId={session.user.id}
    />
  );
}
