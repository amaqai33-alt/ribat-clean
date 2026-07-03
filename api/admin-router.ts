import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import {
  users, partners, stores, products,
  pharmacies, pharmacyProducts,
  orders, transportRequests, consultations, siteSettings,
} from "@db/schema";
import { eq, desc, count } from "drizzle-orm";

export const adminRouter = createRouter({
  // ===== DASHBOARD STATS =====
  stats: publicQuery.query(async () => {
    const db = getDb();
    const [usersCount] = await db.select({ value: count() }).from(users);
    const [storesCount] = await db.select({ value: count() }).from(stores);
    const [productsCount] = await db.select({ value: count() }).from(products);
    const [pharmaciesCount] = await db.select({ value: count() }).from(pharmacies);
    const [pharmacyProductsCount] = await db.select({ value: count() }).from(pharmacyProducts);
    const [ordersCount] = await db.select({ value: count() }).from(orders);
    const [partnersCount] = await db.select({ value: count() }).from(partners);
    const [transportCount] = await db.select({ value: count() }).from(transportRequests);
    const [consultationsCount] = await db.select({ value: count() }).from(consultations);

    return {
      users: usersCount.value,
      stores: storesCount.value,
      products: productsCount.value,
      pharmacies: pharmaciesCount.value,
      pharmacyProducts: pharmacyProductsCount.value,
      orders: ordersCount.value,
      partners: partnersCount.value,
      transportRequests: transportCount.value,
      consultations: consultationsCount.value,
    };
  }),

  // ===== USERS MANAGEMENT =====
  usersList: publicQuery.query(async () => {
    const db = getDb();
    return db.query.users.findMany({
      orderBy: desc(users.createdAt),
    });
  }),

  updateUserRole: publicQuery
    .input(z.object({ id: z.number(), role: z.enum(["user", "admin"]) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.update(users).set({ role: input.role }).where(eq(users.id, input.id));
      return { success: true };
    }),

  // ===== STORES CRUD =====
  storesList: publicQuery.query(async () => {
    const db = getDb();
    return db.query.stores.findMany({ orderBy: desc(stores.createdAt) });
  }),

  storeById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.query.stores.findFirst({
        where: eq(stores.id, input.id),
      });
    }),

  createStore: publicQuery
    .input(z.object({
      name: z.string().min(1),
      category: z.string().min(1),
      description: z.string().optional(),
      city: z.string().optional(),
      image: z.string().optional(),
      logo: z.string().optional(),
      rating: z.string().default("4.5"),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(stores).values(input);
      return { success: true, id: Number(result[0].insertId) };
    }),

  updateStore: publicQuery
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      category: z.string().optional(),
      description: z.string().optional(),
      city: z.string().optional(),
      image: z.string().optional(),
      logo: z.string().optional(),
      active: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(stores).set(data).where(eq(stores.id, id));
      return { success: true };
    }),

  deleteStore: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(stores).where(eq(stores.id, input.id));
      await db.delete(products).where(eq(products.storeId, input.id));
      return { success: true };
    }),

  // ===== STORE PRODUCTS CRUD =====
  storeProductsList: publicQuery
    .input(z.object({ storeId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.query.products.findMany({
        where: eq(products.storeId, input.storeId),
        orderBy: desc(products.createdAt),
      });
    }),

  createProduct: publicQuery
    .input(z.object({
      storeId: z.number(),
      name: z.string().min(1),
      price: z.string().min(1),
      oldPrice: z.string().optional(),
      image: z.string().optional(),
      category: z.string().optional(),
      description: z.string().optional(),
      usageInstructions: z.string().optional(),
      composition: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(products).values(input);
      // Update store products count
      const count_result = await db.select({ value: count() }).from(products).where(eq(products.storeId, input.storeId));
      await db.update(stores).set({ productsCount: count_result[0].value }).where(eq(stores.id, input.storeId));
      return { success: true, id: Number(result[0].insertId) };
    }),

  updateProduct: publicQuery
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      price: z.string().optional(),
      oldPrice: z.string().optional(),
      image: z.string().optional(),
      category: z.string().optional(),
      description: z.string().optional(),
      usageInstructions: z.string().optional(),
      composition: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(products).set(data).where(eq(products.id, id));
      return { success: true };
    }),

  deleteProduct: publicQuery
    .input(z.object({ id: z.number(), storeId: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(products).where(eq(products.id, input.id));
      const count_result = await db.select({ value: count() }).from(products).where(eq(products.storeId, input.storeId));
      await db.update(stores).set({ productsCount: count_result[0].value }).where(eq(stores.id, input.storeId));
      return { success: true };
    }),

  // ===== PHARMACIES CRUD =====
  pharmaciesList: publicQuery.query(async () => {
    const db = getDb();
    return db.query.pharmacies.findMany({ orderBy: desc(pharmacies.createdAt) });
  }),

  pharmacyById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.query.pharmacies.findFirst({
        where: eq(pharmacies.id, input.id),
      });
    }),

  createPharmacy: publicQuery
    .input(z.object({
      name: z.string().min(1),
      category: z.string().min(1),
      description: z.string().optional(),
      city: z.string().optional(),
      image: z.string().optional(),
      logo: z.string().optional(),
      rating: z.string().default("4.5"),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(pharmacies).values(input);
      return { success: true, id: Number(result[0].insertId) };
    }),

  updatePharmacy: publicQuery
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      category: z.string().optional(),
      description: z.string().optional(),
      city: z.string().optional(),
      image: z.string().optional(),
      logo: z.string().optional(),
      active: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(pharmacies).set(data).where(eq(pharmacies.id, id));
      return { success: true };
    }),

  deletePharmacy: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(pharmacies).where(eq(pharmacies.id, input.id));
      await db.delete(pharmacyProducts).where(eq(pharmacyProducts.pharmacyId, input.id));
      return { success: true };
    }),

  // ===== PHARMACY PRODUCTS CRUD =====
  pharmacyProductsList: publicQuery
    .input(z.object({ pharmacyId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.query.pharmacyProducts.findMany({
        where: eq(pharmacyProducts.pharmacyId, input.pharmacyId),
        orderBy: desc(pharmacyProducts.createdAt),
      });
    }),

  createPharmacyProduct: publicQuery
    .input(z.object({
      pharmacyId: z.number(),
      name: z.string().min(1),
      price: z.string().min(1),
      oldPrice: z.string().optional(),
      image: z.string().optional(),
      category: z.string().optional(),
      description: z.string().optional(),
      usageInstructions: z.string().optional(),
      composition: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(pharmacyProducts).values(input);
      const count_result = await db.select({ value: count() }).from(pharmacyProducts).where(eq(pharmacyProducts.pharmacyId, input.pharmacyId));
      await db.update(pharmacies).set({ productsCount: count_result[0].value }).where(eq(pharmacies.id, input.pharmacyId));
      return { success: true, id: Number(result[0].insertId) };
    }),

  updatePharmacyProduct: publicQuery
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      price: z.string().optional(),
      oldPrice: z.string().optional(),
      image: z.string().optional(),
      description: z.string().optional(),
      usageInstructions: z.string().optional(),
      composition: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const { id, ...data } = input;
      await db.update(pharmacyProducts).set(data).where(eq(pharmacyProducts.id, id));
      return { success: true };
    }),

  deletePharmacyProduct: publicQuery
    .input(z.object({ id: z.number(), pharmacyId: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(pharmacyProducts).where(eq(pharmacyProducts.id, input.id));
      const count_result = await db.select({ value: count() }).from(pharmacyProducts).where(eq(pharmacyProducts.pharmacyId, input.pharmacyId));
      await db.update(pharmacies).set({ productsCount: count_result[0].value }).where(eq(pharmacies.id, input.pharmacyId));
      return { success: true };
    }),

  // ===== ORDERS MANAGEMENT =====
  ordersList: publicQuery.query(async () => {
    const db = getDb();
    return db.query.orders.findMany({ orderBy: desc(orders.createdAt) });
  }),

  updateOrderStatus: publicQuery
    .input(z.object({ id: z.number(), status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.update(orders).set({ status: input.status }).where(eq(orders.id, input.id));
      return { success: true };
    }),

  // ===== SITE SETTINGS =====
  getSettings: publicQuery.query(async () => {
    const db = getDb();
    return db.query.siteSettings.findMany();
  }),

  updateSetting: publicQuery
    .input(z.object({ key: z.string(), value: z.string() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.insert(siteSettings)
        .values({ key: input.key, value: input.value })
        .onDuplicateKeyUpdate({ set: { value: input.value } });
      return { success: true };
    }),

  // ===== TRANSPORT REQUESTS =====
  transportList: publicQuery.query(async () => {
    const db = getDb();
    return db.query.transportRequests.findMany({ orderBy: desc(transportRequests.createdAt) });
  }),

  updateTransportStatus: publicQuery
    .input(z.object({ id: z.number(), status: z.enum(["pending", "confirmed", "in_progress", "completed", "cancelled"]) }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.update(transportRequests).set({ status: input.status }).where(eq(transportRequests.id, input.id));
      return { success: true };
    }),

  // ===== CONSULTATIONS =====
  consultationsList: publicQuery.query(async () => {
    const db = getDb();
    return db.query.consultations.findMany({ orderBy: desc(consultations.createdAt) });
  }),
});
