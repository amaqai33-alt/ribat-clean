import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { adminUsers } from "@db/schema";
import { eq, desc } from "drizzle-orm";
import { sign, verify } from "hono/jwt";

const ADMIN_SECRET = "ribat-alkhayl-admin-secret-2025";

// Simple hash function for demo (in production use bcrypt)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36) + str.length.toString(36);
}

async function authenticateAdmin(headers: Headers) {
  const authHeader = headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Unauthorized");
  }
  const token = authHeader.slice(7);
  const payload = await verify(token, ADMIN_SECRET, "HS256");
  if (!payload || typeof payload !== "object" || !payload.adminId) {
    throw new Error("Invalid token");
  }
  const db = getDb();
  const admin = await db.query.adminUsers.findFirst({
    where: eq(adminUsers.id, payload.adminId as number),
  });
  if (!admin || !admin.active) throw new Error("Admin not found or inactive");
  return admin;
}

export const adminLoginRouter = createRouter({
  // Check if any admin exists
  checkFirstAdmin: publicQuery.query(async () => {
    const db = getDb();
    const count = await db.select().from(adminUsers).limit(1);
    return { exists: count.length > 0 };
  }),

  // Create the FIRST admin (only works when no admin exists)
  createFirstAdmin: publicQuery
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(4),
      name: z.string().min(1),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();

      // Check if any admin already exists
      const existing = await db.select().from(adminUsers).limit(1);
      if (existing.length > 0) {
        throw new Error("An admin already exists. Please login instead.");
      }

      const result = await db.insert(adminUsers).values({
        email: input.email,
        passwordHash: simpleHash(input.password),
        name: input.name,
        role: "superadmin",
      });

      const adminId = Number(result[0].insertId);
      const token = await sign(
        { adminId, email: input.email, role: "superadmin" },
        ADMIN_SECRET
      );

      return {
        success: true,
        token,
        user: {
          id: adminId,
          name: input.name,
          email: input.email,
          role: "superadmin",
        },
      };
    }),

  // Admin login
  login: publicQuery
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(4),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const admin = await db.query.adminUsers.findFirst({
        where: eq(adminUsers.email, input.email),
      });

      if (!admin) throw new Error("Invalid email or password");
      if (admin.passwordHash !== simpleHash(input.password)) {
        throw new Error("Invalid email or password");
      }
      if (!admin.active) throw new Error("Account is disabled");

      const token = await sign(
        { adminId: admin.id, email: admin.email, role: admin.role },
        ADMIN_SECRET
      );

      return {
        success: true,
        token,
        user: {
          id: admin.id,
          name: admin.name || "مدير",
          email: admin.email,
          role: admin.role,
        },
      };
    }),

  // List all admins (requires admin auth)
  list: publicQuery.query(async ({ ctx }) => {
    // Try to authenticate as admin
    try {
      await authenticateAdmin(ctx.req.headers);
    } catch {
      throw new Error("Unauthorized");
    }
    const db = getDb();
    return db.query.adminUsers.findMany({
      orderBy: desc(adminUsers.createdAt),
    });
  }),

  // Register new admin (requires existing admin auth)
  register: publicQuery
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(4),
      name: z.string().min(1),
      role: z.enum(["admin", "superadmin"]).default("admin"),
    }))
    .mutation(async ({ input, ctx }) => {
      // Verify caller is admin
      try {
        await authenticateAdmin(ctx.req.headers);
      } catch {
        throw new Error("Unauthorized");
      }

      const db = getDb();
      const result = await db.insert(adminUsers).values({
        email: input.email,
        passwordHash: simpleHash(input.password),
        name: input.name,
        role: input.role,
      });

      return { success: true, id: Number(result[0].insertId) };
    }),

  // Delete admin (requires superadmin)
  delete: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      // Verify caller is superadmin
      try {
        const caller = await authenticateAdmin(ctx.req.headers);
        if (caller.role !== "superadmin") throw new Error("Superadmin required");
      } catch {
        throw new Error("Unauthorized");
      }

      const db = getDb();
      await db.update(adminUsers).set({ active: false }).where(eq(adminUsers.id, input.id));
      return { success: true };
    }),
});
