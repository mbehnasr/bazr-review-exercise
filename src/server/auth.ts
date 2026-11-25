import "server-only";
import { createHash } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { db } from "@/db";
import { adminRoles, sessions, users } from "@/db/schema";
import type { Permission } from "./permissions";

export type SessionUser = { id: string; phone: string };

export async function currentUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get("session")?.value;
  if (!token) return null;
  const hash = createHash("sha256").update(token).digest("hex");
  const [row] = await db
    .select({ id: users.id, phone: users.phone })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.tokenHash, hash), gt(sessions.expiresAt, new Date())));
  return row ?? null;
}

/** Any signed-in person. Sends everyone else to the sign-in page. */
export async function requireUser(): Promise<SessionUser> {
  const user = await currentUser();
  if (!user) redirect("/login");
  return user;
}

/**
 * Panel only: a signed-in person whose role has `permission`. Everyone else gets a 404, so the
 * panel's routes are invisible to them.
 */
export async function requirePermission(permission: Permission): Promise<SessionUser> {
  const user = await requireUser();
  const [role] = await db.select().from(adminRoles).where(eq(adminRoles.userId, user.id));
  if (!role || !(role.isSuper || role.permissions.includes(permission))) notFound();
  return user;
}
