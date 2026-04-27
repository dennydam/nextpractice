import { z } from "zod";

// ── 商品 Schema ────────────────────────────────────────────────────────────────
// 型別從 schema 推導，不手寫 interface，schema 就是唯一來源
export const ProductSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  price: z.number().positive(),
  originalPrice: z.number().positive().optional(),
  description: z.string().min(1),
  image: z.string().url(),
  category: z.string().min(1),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
  tags: z.array(z.string()),
});

export const CartItemSchema = z.object({
  product: ProductSchema,
  quantity: z.number().int().positive(),
});

// ── URL Params Schema ──────────────────────────────────────────────────────────
// z.coerce.number()：string → number 自動轉型，"abc" 會 throw
export const ProductParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// ── 型別從 schema 推導，src/types/index.ts 直接 re-export ─────────────────────
export type Product = z.infer<typeof ProductSchema>;
export type CartItem = z.infer<typeof CartItemSchema>;
