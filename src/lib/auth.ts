import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSyncDb } from "./mongodb";
import { isAdmin, normalizeRole, type UserRole } from "./roles";

function createAuth() {
  const db = getSyncDb();

  return betterAuth({
    database: mongodbAdapter(db, {
      // Disable multi-doc transactions so both standalone MongoDB and Atlas work seamlessly
      transaction: false,
    }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL:
      process.env.BETTER_AUTH_URL ||
      process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000",
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
    },
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "customer",
          input: false,
        },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
            const assignedRole: UserRole =
              adminEmail && user.email.toLowerCase() === adminEmail
                ? "admin"
                : "customer";
            return {
              data: {
                ...user,
                role: assignedRole,
              },
            };
          },
        },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7, // 7 days
      updateAge: 60 * 60 * 24, // 1 day
      cookieCache: {
        enabled: true,
        maxAge: 60 * 5, // 5 minutes
      },
    },
    plugins: [nextCookies()],
  });
}

type AuthInstance = ReturnType<typeof createAuth>;

let cachedAuth: AuthInstance | undefined;

export function getAuth(): AuthInstance {
  if (!cachedAuth) {
    cachedAuth = createAuth();
  }
  return cachedAuth;
}

/**
 * Helper for Server Components, Server Actions, and Route Handlers
 * to retrieve the authenticated session on the server.
 */
export async function getServerSession() {
  const requestHeaders = await headers();
  return getAuth().api.getSession({
    headers: requestHeaders,
  });
}

/**
 * Server-side authorization guard for Server Components.
 * Redirects unauthenticated users to /login and unauthorized roles to /dashboard?error=forbidden.
 */
export async function requireRole(allowedRoles: UserRole[]) {
  const session = await getServerSession();
  if (!session) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const role = normalizeRole(session.user.role);
  if (!allowedRoles.includes(role)) {
    redirect("/dashboard?error=forbidden");
  }

  return { session, role, isAdmin: isAdmin(role) };
}
