import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { otpCodes, users, wallets } from "@db/schema";
import { eq } from "drizzle-orm";
import { sign } from "hono/jwt";

const OTP_SECRET = "ribat-alkhayl-otp-secret-2025";

export const otpRouter = createRouter({
  // Send OTP (always returns 1234 for demo)
  send: publicQuery
    .input(z.object({ phone: z.string().min(9).max(15) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const code = "1234";
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      await db.insert(otpCodes).values({
        phone: input.phone,
        code,
        expiresAt,
      });

      return { success: true, message: "OTP sent" };
    }),

  // Verify OTP and create/login user
  verify: publicQuery
    .input(z.object({
      phone: z.string().min(9).max(15),
      code: z.string().length(4),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();

      if (input.code !== "1234") {
        throw new Error("Invalid OTP code");
      }

      let user = await db.query.users.findFirst({
        where: eq(users.unionId, input.phone),
      });

      if (!user) {
        const result = await db.insert(users).values({
          unionId: input.phone,
          name: "User " + input.phone.slice(-4),
          phone: input.phone,
          role: "user",
        });
        const userId = Number(result[0].insertId);
        user = await db.query.users.findFirst({
          where: eq(users.id, userId),
        });

        await db.insert(wallets).values({
          userId: userId,
          balance: "0.00",
        });
      }

      if (!user) throw new Error("Failed to create user");

      const token = await sign(
        { userId: user.id, phone: user.phone, role: user.role },
        OTP_SECRET
      );

      return {
        success: true,
        token,
        user: {
          id: user.id,
          name: user.name,
          phone: user.phone,
          role: user.role,
        },
      };
    }),
});
