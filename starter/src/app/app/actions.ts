"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { toCentimes } from "@/lib/money";
import { firstError, itemSchema } from "@/lib/validation";

export type ItemState = { error?: string; ok?: boolean };

// Example feature: replace "items" with the product's own data (bookings, customers, orders...).
export async function addItem(_prev: ItemState, formData: FormData): Promise<ItemState> {
  const parsed = itemSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: firstError(parsed.error) };
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims?.sub;
  if (!userId) return { error: "Please log in again." };
  const { error } = await supabase
    .from("items")
    .insert({ owner_id: userId, title: parsed.data.title, amount_centimes: toCentimes(parsed.data.amount) });
  if (error) {
    console.error("addItem", error);
    return { error: "Could not save. Please try again." };
  }
  revalidatePath("/app");
  return { ok: true };
}

export async function deleteItem(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const supabase = await createClient();
  // RLS guarantees a user can only delete their own rows.
  const { error } = await supabase.from("items").delete().eq("id", id);
  if (error) console.error("deleteItem", error);
  revalidatePath("/app");
}
