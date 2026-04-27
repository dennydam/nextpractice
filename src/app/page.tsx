import { Metadata } from "next";
import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "ShopNext",
  description: "精選 3C 科技商品，快速到貨。",
  openGraph: {
    title: "ShopNext",
    description: "精選 3C 科技商品，快速到貨。",
    type: "website",
  },
};

export default async function HomePage() {
  const allProducts = await getAllProducts();
  const featured = allProducts.slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="bg-zinc-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <p className="text-orange-400 text-sm font-medium tracking-widest uppercase mb-4">
            2025 精選
          </p>
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6 max-w-xl">
            好用的東西，<br />在這裡找。
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mb-10">
            耳機、筆電、平板、周邊，精挑細選，不賣爛貨。
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/products"
              className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              逛商品
            </Link>
            <Link
              href="/cart"
              className="border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              購物車
            </Link>
          </div>
        </div>
      </section>

      {/* 精選商品 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-zinc-900">本週精選</h2>
          <Link
            href="/products"
            className="text-sm text-zinc-500 hover:text-orange-500 transition-colors"
          >
            全部商品 →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
