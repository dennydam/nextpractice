"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-lg font-bold text-zinc-900 tracking-tight">
            ShopNext
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-600">
            <Link href="/" className="hover:text-zinc-900 transition-colors">
              首頁
            </Link>
            <Link href="/products" className="hover:text-zinc-900 transition-colors">
              商品
            </Link>
          </div>

          <Link
            href="/cart"
            className="relative p-1.5 text-zinc-600 hover:text-zinc-900 transition-colors"
            aria-label="購物車"
          >
            <ShoppingCartIcon className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-orange-500 rounded-full">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
