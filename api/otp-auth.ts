import { jwtVerify } from "jose";
import { getDb } from "./queries/connection";
import { users } from "@db/schema";
import { eq } from "drizzle-orm";

const OTP_SECRET = "ribat-alkhayl-otp-secret-2025";

export async function authenticateOTPRequest(headers: Headers) {
  const authHeader = headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("No OTP token found");
  }

  const token = authHeader.slice(7);
  const secret = new TextEncoder().encode(OTP_SECRET);
  const { payload } = await jwtVerify(token, secret, { clockTolerance: 60 });

  if (!payload || typeof payload !== "object" || !payload.userId) {
    throw new Error("Invalid OTP token");
  }

  const db = getDb();
  const user = await db.query.users.findFirst({
    where: eq(users.id, payload.userId as number),
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}
