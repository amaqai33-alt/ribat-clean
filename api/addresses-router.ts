import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { addresses } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const addressesRouter = createRouter({
  // List addresses for a user
  list: publicQuery
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.query.addresses.findMany({
        where: eq(addresses.userId, input.userId),
        orderBy: desc(addresses.isDefault),
      });
    }),

  // Create address
  create: publicQuery
    .input(z.object({
      userId: z.number(),
      label: z.string().min(1),
      city: z.string().min(1),
      district: z.string().optional(),
      street: z.string().optional(),
      building: z.string().optional(),
      apartment: z.string().optional(),
      zipCode: z.string().optional(),
      isDefault: z.boolean().default(false),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();

      // If setting as default, unset other defaults
      if (input.isDefault) {
        await db.update(addresses)
          .set({ isDefault: false })
          .where(eq(addresses.userId, input.userId));
      }

      const result = await db.insert(addresses).values(input);
      return { success: true, id: Number(result[0].insertId) };
    }),

  // Update address
  update: publicQuery
    .input(z.object({
      id: z.number(),
      label: z.string().optional(),
      city: z.string().optional(),
      district: z.string().optional(),
      street: z.string().optional(),
      building: z.string().optional(),
      apartment: z.string().optional(),
      zipCode: z.string().optional(),
      isDefault: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(addresses).set(data).where(eq(addresses.id, id));
      return { success: true };
    }),

  // Delete address
  delete: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(addresses).where(eq(addresses.id, input.id));
      return { success: true };
    }),
});
