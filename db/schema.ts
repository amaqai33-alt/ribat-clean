import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  decimal,
  boolean,
  json,
  bigint,
} from "drizzle-orm/mysql-core";

// ===== USERS =====
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  phone: varchar("phone", { length: 20 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

// ===== WALLETS =====
export const wallets = mysqlTable("wallets", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  balance: decimal("balance", { precision: 10, scale: 2 }).default("0.00").notNull(),
  currency: varchar("currency", { length: 3 }).default("SAR").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

// ===== PARTNERS =====
export const partners = mysqlTable("partners", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  initials: varchar("initials", { length: 50 }),
  color: varchar("color", { length: 20 }).default("#7B1A1A").notNull(),
  bgColor: varchar("bgColor", { length: 20 }).default("#fee2e2").notNull(),
  image: text("image"),
  active: boolean("active").default(true).notNull(),
  sortOrder: int("sortOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== STORES (Equestrian Stores) =====
export const stores = mysqlTable("stores", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 255 }).notNull(),
  description: text("description"),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("4.5").notNull(),
  productsCount: int("productsCount").default(0).notNull(),
  image: text("image"),
  logo: text("logo"),
  city: varchar("city", { length: 100 }),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== PRODUCTS (Store Products) =====
export const products = mysqlTable("products", {
  id: serial("id").primaryKey(),
  storeId: bigint("storeId", { mode: "number", unsigned: true }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  oldPrice: decimal("oldPrice", { precision: 10, scale: 2 }),
  image: text("image"),
  category: varchar("category", { length: 255 }),
  description: text("description"),
  usageInstructions: text("usage_instructions"),
  composition: text("composition"),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== PHARMACIES (Veterinary Pharmacies - SEPARATE TABLE) =====
export const pharmacies = mysqlTable("pharmacies", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 255 }).notNull(),
  description: text("description"),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("4.5").notNull(),
  productsCount: int("productsCount").default(0).notNull(),
  image: text("image"),
  logo: text("logo"),
  city: varchar("city", { length: 100 }),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== PHARMACY PRODUCTS =====
export const pharmacyProducts = mysqlTable("pharmacy_products", {
  id: serial("id").primaryKey(),
  pharmacyId: bigint("pharmacyId", { mode: "number", unsigned: true }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  oldPrice: decimal("oldPrice", { precision: 10, scale: 2 }),
  image: text("image"),
  category: varchar("category", { length: 255 }),
  description: text("description"),
  usageInstructions: text("usage_instructions"),
  composition: text("composition"),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== ORDERS =====
export const orders = mysqlTable("orders", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["pending", "processing", "shipped", "delivered", "cancelled"]).default("pending").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 50 }),
  items: json("items"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== SITE SETTINGS =====
export const siteSettings = mysqlTable("site_settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 255 }).notNull().unique(),
  value: text("value"),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
});

// ===== TRANSPORT REQUESTS =====
export const transportRequests = mysqlTable("transport_requests", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  fromCity: varchar("fromCity", { length: 100 }).notNull(),
  toCity: varchar("toCity", { length: 100 }).notNull(),
  horseCount: int("horseCount").default(1).notNull(),
  horseType: varchar("horseType", { length: 100 }),
  transportDate: timestamp("transportDate"),
  status: mysqlEnum("status", ["pending", "confirmed", "in_progress", "completed", "cancelled"]).default("pending").notNull(),
  ownerName: varchar("ownerName", { length: 255 }),
  phone: varchar("phone", { length: 20 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== CONSULTATIONS =====
export const consultations = mysqlTable("consultations", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  doctorName: varchar("doctorName", { length: 255 }).notNull(),
  specialty: varchar("specialty", { length: 100 }),
  status: mysqlEnum("status", ["scheduled", "in_progress", "completed", "cancelled"]).default("scheduled").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== USER ADDRESSES =====
export const addresses = mysqlTable("addresses", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  label: varchar("label", { length: 100 }).notNull(), // "المنزل", "العمل", etc.
  city: varchar("city", { length: 100 }).notNull(),
  district: varchar("district", { length: 100 }),
  street: varchar("street", { length: 255 }),
  building: varchar("building", { length: 50 }),
  apartment: varchar("apartment", { length: 50 }),
  zipCode: varchar("zipCode", { length: 20 }),
  isDefault: boolean("isDefault").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== ADMIN USERS (Email/Password) =====
export const adminUsers = mysqlTable("admin_users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }),
  role: mysqlEnum("role", ["admin", "superadmin"]).default("admin").notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== OTP CODES =====
export const otpCodes = mysqlTable("otp_codes", {
  id: serial("id").primaryKey(),
  phone: varchar("phone", { length: 20 }).notNull(),
  code: varchar("code", { length: 10 }).notNull(),
  used: boolean("used").default(false).notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ===== TRANSACTIONS =====
export const transactions = mysqlTable("transactions", {
  id: serial("id").primaryKey(),
  walletId: bigint("walletId", { mode: "number", unsigned: true }).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  type: mysqlEnum("type", ["deposit", "withdrawal", "payment", "refund"]).notNull(),
  description: varchar("description", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Export types
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Partner = typeof partners.$inferSelect;
export type Store = typeof stores.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Pharmacy = typeof pharmacies.$inferSelect;
export type PharmacyProduct = typeof pharmacyProducts.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type Wallet = typeof wallets.$inferSelect;
export type TransportRequest = typeof transportRequests.$inferSelect;
export type Consultation = typeof consultations.$inferSelect;
export type SiteSetting = typeof siteSettings.$inferSelect;
export type OtpCode = typeof otpCodes.$inferSelect;
export type Transaction = typeof transactions.$inferSelect;
export type Address = typeof addresses.$inferSelect;
export type AdminUser = typeof adminUsers.$inferSelect;
