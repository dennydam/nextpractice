"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { TrashIcon, PlusIcon, MinusIcon } from "@heroicons/react/24/outline";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCartStore();

  const summary = useMemo(() => {
    const subtotal = totalPrice();
    const shipping = subtotal >= 1000 ? 0 : 150;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  }, [items, totalPrice]);

  if (items.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-24 text-center">
        <p className="text-4xl mb-4">🛒</p>
        <h1 className="text-xl font-bold text-zinc-900 mb-2">購物車是空的</h1>
        <p className="text-zinc-500 text-sm mb-8">快去挑幾件吧</p>
        <Link
          href="/products"
          className="bg-zinc-900 text-white px-8 py-3 rounded-lg text-sm font-semibold hover:bg-zinc-700 transition-colors"
        >
          去購物
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-zinc-900">
          購物車
          <span className="ml-2 text-sm font-normal text-zinc-400">({items.length} 件)</span>
        </h1>
        <button
          onClick={clearCart}
          className="text-xs text-zinc-400 hover:text-red-500 transition-colors"
        >
          清空
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 商品列表 */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex gap-4 bg-white p-4 rounded-xl border border-zinc-200"
            >
              <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${product.id}`}
                  className="text-sm font-semibold text-zinc-900 line-clamp-1 hover:text-orange-500 transition-colors"
                >
                  {product.name}
                </Link>
                <p className="text-xs text-zinc-400 mt-0.5">{product.category}</p>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center rounded border border-zinc-200 hover:border-zinc-400 transition-colors"
                      aria-label="減少數量"
                    >
                      <MinusIcon className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      className="w-6 h-6 flex items-center justify-center rounded border border-zinc-200 hover:border-zinc-400 transition-colors disabled:opacity-30"
                      aria-label="增加數量"
                    >
                      <PlusIcon className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-zinc-900">
                      NT${(product.price * quantity).toLocaleString()}
                    </span>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-zinc-300 hover:text-red-400 transition-colors"
                      aria-label="刪除"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 結帳區 */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-zinc-200 rounded-xl p-5 sticky top-20">
            <h2 className="font-semibold text-zinc-900 mb-4">訂單摘要</h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>小計</span>
                <span>NT${summary.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>運費</span>
                <span>
                  {summary.shipping === 0 ? (
                    <span className="text-zinc-900 font-medium">免費</span>
                  ) : (
                    `NT$${summary.shipping}`
                  )}
                </span>
              </div>
              {summary.shipping > 0 && (
                <p className="text-xs text-zinc-400">滿 NT$1,000 免運</p>
              )}
              <div className="pt-3 border-t border-zinc-100 flex justify-between font-semibold text-zinc-900">
                <span>總計</span>
                <span>NT${summary.total.toLocaleString()}</span>
              </div>
            </div>

            <button className="mt-5 w-full bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-semibold py-3 rounded-lg transition-colors">
              前往結帳
            </button>

            <Link
              href="/products"
              className="mt-2 w-full block text-center text-xs text-zinc-400 hover:text-zinc-700 transition-colors py-2"
            >
              繼續購物
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
