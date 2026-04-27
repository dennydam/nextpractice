/**
 * Zustand 購物車 Store
 *
 * 面試重點說明：
 * - 對應 Vue 的 Pinia，Zustand 是 React 最直覺的全域狀態管理
 * - 不需要 Provider 包裹，直接 import hook 使用
 * - set() 是不可變更新（immutable），這是 React 思維的核心
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  // Actions
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  // Derived values（對應 Vue 的 computed）
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  // persist middleware：自動同步到 localStorage
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        set((state) => {
          const existing = state.items.find((item) => item.product.id === product.id);
          if (existing) {
            // 已存在 → 數量 +1（注意：React 要 spread 產生新物件，不能直接 mutate）
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          // 新商品 → 加入陣列
          return { items: [...state.items, { product, quantity: 1 }] };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      // 衍生值：相當於 Vue computed
      totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    }),
    {
      name: "cart-storage", // localStorage key
    }
  )
);
