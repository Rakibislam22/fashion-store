"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "@/lib/auth";
import { isAdmin, normalizeRole, type UserRole } from "@/lib/roles";
import { deleteUserAccount, updateUserRole } from "@/lib/db-service";

async function requireAdminSession() {
  const session = await getServerSession();
  if (!session) {
    return { error: "Unauthorized: Please sign in." as const, session: null };
  }
  if (!isAdmin(session.user.role)) {
    return {
      error: "Forbidden: Only admins can manage users." as const,
      session: null,
    };
  }
  return { error: null, session };
}

export async function updateUserRoleAction(
  targetUserId: string,
  role: UserRole
) {
  const auth = await requireAdminSession();
  if (auth.error || !auth.session) return { error: auth.error };

  if (targetUserId === auth.session.user.id) {
    return { error: "You cannot change your own role." };
  }

  const safeRole = normalizeRole(role);

  try {
    const updated = await updateUserRole(targetUserId, safeRole);
    if (!updated) return { error: "User not found." };

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/users");
    return { success: true };
  } catch (error) {
    console.error("Failed to update user role:", error);
    return { error: "Failed to update user role." };
  }
}

export async function deleteUserAction(targetUserId: string) {
  const auth = await requireAdminSession();
  if (auth.error || !auth.session) return { error: auth.error };

  if (targetUserId === auth.session.user.id) {
    return { error: "You cannot delete your own active admin account." };
  }

  try {
    const deleted = await deleteUserAccount(targetUserId);
    if (!deleted) return { error: "User not found." };

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/users");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete user:", error);
    return { error: "Failed to delete user." };
  }
}
