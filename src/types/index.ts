// 型別統一從 schema 推導，這裡只做 re-export
// 好處：型別定義與 runtime 驗證永遠同步，不會出現 interface 和 schema 不一致的問題
export type { Product, CartItem } from "@/lib/schemas";
