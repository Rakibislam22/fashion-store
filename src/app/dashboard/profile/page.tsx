import { getServerSession } from "@/lib/auth";
import ProfileSettingsClient from "@/components/ProfileSettingsClient";

export const dynamic = "force-dynamic";

export default async function DashboardProfilePage() {
  const session = await getServerSession();
  if (!session) return null;

  return <ProfileSettingsClient user={session.user} />;
}
