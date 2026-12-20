"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function ProfileSettingsClient({
  user,
}: {
  user: {
    id: string;
    name: string;
    email: string;
    role?: string | null;
  };
}) {
  const router = useRouter();

  const [name, setName] = useState(user.name);
  const [profileMsg, setProfileMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);
    setIsUpdatingProfile(true);

    const { error } = await authClient.updateUser({
      name: name.trim(),
    });

    setIsUpdatingProfile(false);
    if (error) {
      setProfileMsg({
        type: "error",
        text: error.message || "Failed to update profile.",
      });
      return;
    }

    setProfileMsg({ type: "success", text: "Profile updated successfully." });
    router.refresh();
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg(null);

    if (newPassword.length < 6) {
      setPasswordMsg({
        type: "error",
        text: "New password must be at least 6 characters.",
      });
      return;
    }

    setIsUpdatingPassword(true);
    const { error } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: false,
    });

    setIsUpdatingPassword(false);
    if (error) {
      setPasswordMsg({
        type: "error",
        text: error.message || "Failed to change password.",
      });
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setPasswordMsg({
      type: "success",
      text: "Password updated successfully.",
    });
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
          Account Settings
        </p>
        <h1 className="font-display text-3xl mt-1">Profile & Security</h1>
      </div>

      {/* Profile Info */}
      <form
        onSubmit={handleUpdateProfile}
        className="bg-base-200 border border-base-300 p-6 space-y-4"
      >
        <h2 className="font-display text-xl">Profile Information</h2>

        {profileMsg && (
          <div
            role="alert"
            className={`alert rounded-none text-sm ${
              profileMsg.type === "success" ? "alert-success" : "alert-error"
            }`}
          >
            <span>{profileMsg.text}</span>
          </div>
        )}

        <div>
          <label className="block font-sans text-xs font-medium mb-1">
            Email Address
          </label>
          <input
            type="email"
            disabled
            value={user.email}
            className="input input-bordered input-sm w-full bg-base-300/50 rounded-none"
          />
        </div>

        <div>
          <label className="block font-sans text-xs font-medium mb-1">
            Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input input-bordered input-sm w-full bg-base-100 rounded-none"
          />
        </div>

        <button
          type="submit"
          disabled={isUpdatingProfile}
          className="btn btn-primary btn-sm rounded-none"
        >
          {isUpdatingProfile ? (
            <span className="loading loading-spinner loading-xs" />
          ) : (
            "Save Changes"
          )}
        </button>
      </form>

      {/* Change Password */}
      <form
        onSubmit={handleChangePassword}
        className="bg-base-200 border border-base-300 p-6 space-y-4"
      >
        <h2 className="font-display text-xl">Change Password</h2>

        {passwordMsg && (
          <div
            role="alert"
            className={`alert rounded-none text-sm ${
              passwordMsg.type === "success" ? "alert-success" : "alert-error"
            }`}
          >
            <span>{passwordMsg.text}</span>
          </div>
        )}

        <div>
          <label className="block font-sans text-xs font-medium mb-1">
            Current Password
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="input input-bordered input-sm w-full bg-base-100 rounded-none"
          />
        </div>

        <div>
          <label className="block font-sans text-xs font-medium mb-1">
            New Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="input input-bordered input-sm w-full bg-base-100 rounded-none"
          />
        </div>

        <button
          type="submit"
          disabled={isUpdatingPassword}
          className="btn btn-primary btn-sm rounded-none"
        >
          {isUpdatingPassword ? (
            <span className="loading loading-spinner loading-xs" />
          ) : (
            "Update Password"
          )}
        </button>
      </form>
    </div>
  );
}
