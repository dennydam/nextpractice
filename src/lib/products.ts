import { z } from "zod";
import { ProductSchema } from "@/lib/schemas";
import type { Product } from "@/types";

// mock 資料也過一次 parse，確保資料本身符合 schema
// 真實專案這裡換成 fetch + ProductSchema.parse(await res.json())
export const PRODUCTS: Product[] = z.array(ProductSchema).parse([
  {
    id: 1,
    name: "Sony WH-1000XM5 降噪耳機",
    price: 8990,
    originalPrice: 10990,
    description:
      "Sony 目前旗艦降噪耳機，ANC 效果在同價位裡確實數一數二。連續播放約 30 小時，折疊後體積不大。通勤或搭飛機用蠻值得的，但如果你主要在安靜環境聽音樂，可以考慮低一階的型號。",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    category: "耳機",
    rating: 4.8,
    reviewCount: 1243,
    stock: 15,
    tags: ["降噪", "藍牙", "無線", "Hi-Res"],
  },
  {
    id: 2,
    name: "Apple MacBook Air M3",
    price: 37900,
    originalPrice: 39900,
    description:
      "M3 版本的日常效能對大多數人已經夠用，15 吋螢幕比 13 吋舒服不少。風扇很少轉，重量也還好。如果你不跑很重的影像或 3D 工作，這台通常撐四、五年沒問題。",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    category: "筆記型電腦",
    rating: 4.9,
    reviewCount: 3871,
    stock: 8,
    tags: ["Apple", "M3", "輕薄", "創作者"],
  },
  {
    id: 3,
    name: "Kindle Paperwhite 簽名版",
    price: 5290,
    originalPrice: 5990,
    description:
      "螢幕比舊款大一點，加了調色溫之後睡前看也不太刺眼。防水這點在泡澡或下雨天有用到過。32GB 夠放幾千本書，電池真的可以撐很久，一般人大概一個多月才需要充一次。",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80",
    category: "閱讀器",
    rating: 4.7,
    reviewCount: 892,
    stock: 23,
    tags: ["電子書", "防水", "閱讀", "Amazon"],
  },
  {
    id: 4,
    name: "Samsung 27\" 4K 曲面螢幕",
    price: 12900,
    originalPrice: 15900,
    description:
      "27 吋曲面，4K 解析度在這個價位算少見。HDR 效果還行，不過要在暗環境才明顯。USB-C 可以直接幫筆電充電，桌面線路整理起來方便。主要玩遊戲加寫程式兼用的話是個不錯的選擇。",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    category: "螢幕",
    rating: 4.6,
    reviewCount: 567,
    stock: 5,
    tags: ["4K", "曲面", "HDR", "144Hz"],
  },
  {
    id: 5,
    name: "Logitech MX Master 3S 滑鼠",
    price: 3290,
    originalPrice: 3990,
    description:
      "拿起來很順手，側面握感比一般滑鼠好一些。滾輪可以切換兩種模式，習慣之後很難回頭。靜音版點擊聲真的很小，辦公室用不會打擾到旁邊的人。最多可以切三台裝置。",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    category: "周邊",
    rating: 4.8,
    reviewCount: 2103,
    stock: 31,
    tags: ["人體工學", "無線", "靜音", "多裝置"],
  },
  {
    id: 6,
    name: "iPad Pro 13\" M4",
    price: 39900,
    originalPrice: 42900,
    description:
      "OLED 螢幕顯色真的好，拿去戶外用也夠亮。薄到有點誇張，拿在手上不像在拿平板。搭配 Apple Pencil 畫圖或手寫筆記很流暢。純看影片或瀏覽的話有點大材小用，比較適合有創作需求的人。",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
    category: "平板",
    rating: 4.9,
    reviewCount: 1567,
    stock: 12,
    tags: ["Apple", "M4", "OLED", "觸控"],
  },
]);

// 模擬網路延遲（展示 async 資料取得）
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getAllProducts(): Promise<Product[]> {
  await delay(100); // 模擬 API 延遲
  return PRODUCTS;
}

export async function getProductById(id: number): Promise<Product | null> {
  await delay(50);
  return PRODUCTS.find((p) => p.id === id) ?? null;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  await delay(50);
  return PRODUCTS.filter((p) => p.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(PRODUCTS.map((p) => p.category))];
}
