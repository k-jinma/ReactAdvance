
import { supabase } from "./supabase"

export type Category = "drink" | "food" | "sweets"

export type MenuItem = {
  id: number
  name: string
  price: number
}

export async function fetchMenuItems(category: Category): Promise<MenuItem[]>{

    const {data, error} = await supabase
    .from("menu_items")
    .select("id, name, price")
    .eq("category", category) // where category = '…' にあたる
    .order("id")

    if (error) throw error

    return data
}