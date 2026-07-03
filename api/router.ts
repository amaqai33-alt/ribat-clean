import { authRouter } from "./auth-router";
import { otpRouter } from "./otp-router";
import { walletRouter } from "./wallet-router";
import { partnersRouter } from "./partners-router";
import { adminRouter } from "./admin-router";
import { adminLoginRouter } from "./admin-login-router";
import { addressesRouter } from "./addresses-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  otp: otpRouter,
  adminAuth: adminLoginRouter,
  wallet: walletRouter,
  partners: partnersRouter,
  addresses: addressesRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
