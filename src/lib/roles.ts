export type UserRole = "admin" | "customer";

export function normalizeRole(role?: string | null): UserRole {
  return role === "admin" ? "admin" : "customer";
}

export function isAdmin(role?: string | null): boolean {
  return normalizeRole(role) === "admin";
}
