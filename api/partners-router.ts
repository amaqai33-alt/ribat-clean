import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { partners } from "@db/schema";
import { eq, asc } from "drizzle-orm";

export const partnersRouter = createRouter({
  // List all partners
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.query.partners.findMany({
      orderBy: asc(partners.sortOrder),
    });
  }),

  // Get single partner
  get: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.query.partners.findFirst({
        where: eq(partners.id, input.id),
      });
    }),

  // Create partner (supports image or initials)
  create: publicQuery
    .input(z.object({
      name: z.string().min(1),
      initials: z.string().optional(),
      color: z.string().default("#7B1A1A"),
      bgColor: z.string().default("#fee2e2"),
      image: z.string().optional(),
      active: z.boolean().default(true),
      sortOrder: z.number().default(0),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      // Auto-generate initials from name if not provided and no image
      if (!input.image && !input.initials) {
        input.initials = input.name.slice(0, 2);
      }
      const result = await db.insert(partners).values(input);
      return { success: true, id: Number(result[0].insertId) };
    }),

  // Update partner
  update: publicQuery
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      initials: z.string().optional(),
      color: z.string().optional(),
      bgColor: z.string().optional(),
      image: z.string().optional(),
      active: z.boolean().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(partners).set(data).where(eq(partners.id, id));
      return { success: true };
    }),

  // Delete partner
  delete: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(partners).where(eq(partners.id, input.id));
      return { success: true };
    }),
});
