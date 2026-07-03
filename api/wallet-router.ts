import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { wallets, transactions } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const walletRouter = createRouter({
  // Get wallet by user ID
  get: publicQuery
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const wallet = await db.query.wallets.findFirst({
        where: eq(wallets.userId, input.userId),
      });
      return wallet || null;
    }),

  // Get transaction history
  transactions: publicQuery
    .input(z.object({ walletId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.query.transactions.findMany({
        where: eq(transactions.walletId, input.walletId),
        orderBy: desc(transactions.createdAt),
      });
    }),

  // Add balance (deposit)
  deposit: publicQuery
    .input(z.object({
      walletId: z.number(),
      amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
      description: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const wallet = await db.query.wallets.findFirst({
        where: eq(wallets.id, input.walletId),
      });
      if (!wallet) throw new Error("Wallet not found");

      const newBalance = (parseFloat(wallet.balance) + parseFloat(input.amount)).toFixed(2);

      await db.update(wallets)
        .set({ balance: newBalance })
        .where(eq(wallets.id, input.walletId));

      await db.insert(transactions).values({
        walletId: input.walletId,
        amount: input.amount,
        type: "deposit",
        description: input.description || "Deposit",
      });

      return { success: true, newBalance };
    }),

  // Deduct balance (payment)
  pay: publicQuery
    .input(z.object({
      walletId: z.number(),
      amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
      description: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const wallet = await db.query.wallets.findFirst({
        where: eq(wallets.id, input.walletId),
      });
      if (!wallet) throw new Error("Wallet not found");

      const currentBalance = parseFloat(wallet.balance);
      const payAmount = parseFloat(input.amount);

      if (currentBalance < payAmount) {
        throw new Error("Insufficient balance");
      }

      const newBalance = (currentBalance - payAmount).toFixed(2);

      await db.update(wallets)
        .set({ balance: newBalance })
        .where(eq(wallets.id, input.walletId));

      await db.insert(transactions).values({
        walletId: input.walletId,
        amount: input.amount,
        type: "payment",
        description: input.description || "Payment",
      });

      return { success: true, newBalance };
    }),
});
