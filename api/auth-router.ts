import { z } from "zod";
import * as cookie from "cookie";
import { Session } from "@contracts/constants";
import { getSessionCookieOptions } from "./lib/cookies";
import { createRouter, authedQuery, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { users } from "@db/schema";
import { eq } from "drizzle-orm";

export const authRouter = createRouter({
  me: authedQuery.query((opts) => opts.ctx.user),
  logout: authedQuery.mutation(async ({ ctx }) => {
    const opts = getSessionCookieOptions(ctx.req.headers);
    ctx.resHeaders.append(
      "set-cookie",
      cookie.serialize(Session.cookieName, "", {
        httpOnly: opts.httpOnly,
        path: opts.path,
        sameSite: opts.sameSite?.toLowerCase() as "lax" | "none",
        secure: opts.secure,
        maxAge: 0,
      }),
    );
    return { success: true };
  }),
  updateProfile: publicQuery
    .input(z.object({
      avatar: z.string().optional(),
      name: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const db = getDb();
      const userId = ctx.user?.id;
      if (!userId) throw new Error("Not authenticated");

      const updateData: any = {};
      if (input.avatar !== undefined) updateData.avatar = input.avatar;
      if (input.name !== undefined) updateData.name = input.name;

      await db.update(users).set(updateData).where(eq(users.id, userId));

      const user = await db.query.users.findFirst({
        where: eq(users.id, userId),
      });

      return { success: true, user };
    }),
});
