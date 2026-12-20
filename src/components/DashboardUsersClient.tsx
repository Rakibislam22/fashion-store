"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteUserAction,
  updateUserRoleAction,
} from "@/app/actions/users";
import type { AdminUserRecord } from "@/lib/db-service";
import type { UserRole } from "@/lib/roles";

export default function DashboardUsersClient({
  users,
  currentUserId,
}: {
  users: AdminUserRecord[];
  currentUserId: string;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    setFeedback(null);
    setBusyId(userId);
    const result = await updateUserRoleAction(userId, newRole);
    setBusyId(null);

    if (result.error) {
      setFeedback({ type: "error", text: result.error });
      return;
    }

    setFeedback({ type: "success", text: "User role updated." });
    router.refresh();
  };

  const handleDelete = async (user: AdminUserRecord) => {
    setFeedback(null);
    setBusyId(user.id);
    const result = await deleteUserAction(user.id);
    setBusyId(null);

    if (result.error) {
      setFeedback({ type: "error", text: result.error });
      return;
    }

    setFeedback({
      type: "success",
      text: `Removed user ${user.email}.`,
    });
    router.refresh();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
          Access Control
        </p>
        <h1 className="font-display text-3xl mt-1">
          User Management ({users.length})
        </h1>
        <p className="font-sans text-sm text-base-content/60 mt-1">
          Promote customers to admins, manage roles, or remove user accounts.
        </p>
      </div>

      {feedback && (
        <div
          role="alert"
          className={`alert rounded-none text-sm font-sans ${
            feedback.type === "success" ? "alert-success" : "alert-error"
          }`}
        >
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="bg-base-200 border border-base-300 overflow-x-auto">
        <table className="table font-sans text-sm">
          <thead>
            <tr className="border-base-300">
              <th>User</th>
              <th>Email</th>
              <th>Joined</th>
              <th>Role</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isSelf = user.id === currentUserId;
              return (
                <tr key={user.id} className="border-base-300">
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{user.name}</span>
                      {isSelf && (
                        <span className="badge badge-xs badge-primary rounded-none">
                          You
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="text-base-content/80">{user.email}</td>
                  <td className="text-xs text-base-content/60">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td>
                    <select
                      value={user.role}
                      disabled={isSelf || busyId === user.id}
                      onChange={(e) =>
                        handleRoleChange(user.id, e.target.value as UserRole)
                      }
                      className="select select-bordered select-xs rounded-none bg-base-100 capitalize"
                      aria-label={`Role for ${user.email}`}
                    >
                      <option value="customer">customer</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="text-right">
                    <button
                      onClick={() => handleDelete(user)}
                      disabled={isSelf || busyId === user.id}
                      className="btn btn-ghost btn-xs text-error rounded-none disabled:opacity-40"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
