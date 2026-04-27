import { Metadata } from "next";
import { getAllProducts, getAllCategories } from "@/lib/products";
import CategoryFilter from "@/components/CategoryFilter";

export const metadata: Metadata = {
  title: "商品列表",
  description: "耳機、筆電、平板、螢幕、周邊，精選 3C 商品。",
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getAllProducts(),
    Promise.resolve(getAllCategories()),
  ]);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">所有商品</h1>
      </div>
      <CategoryFilter products={products} categories={categories} />
    </main>
  );
}
