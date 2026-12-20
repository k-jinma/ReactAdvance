// src/lib/menuApi.ts(ステップH)
import { supabase } from "./supabase" // ← 追加

// メニューの分類(カテゴリ)の型。menu_items テーブルの category 列と同じ3つ
export type Category = "drink" | "food" | "sweets"

// ↓ 追加ここから：メニュー1品分のデータの型
export type MenuItem = {
  id: number
  name: string
  price: number
}
// ↑ 追加ここまで

// ↓ 追加ここから：指定したカテゴリのメニューを取ってくる関数
// SQL の select id, name, price from menu_items where category = 'drink' order by id; と同じ
export async function fetchMenuItems(category: Category): Promise<MenuItem[]> {
  const { data, error } = await supabase
    .from("menu_items")
    .select("id, name, price")
    .eq("category", category) // where category = '…' にあたる
    .order("id")

  if (error) throw error // 失敗したらエラーを投げる

  return data
}
// ↑ 追加ここまで