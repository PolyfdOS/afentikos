import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Inbox, LogOut, Trash2 } from "lucide-react";
import { AddItemForm } from "@/components/add-item-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { hasSupabase } from "@/lib/env";
import { formatMAD, sumCentimes } from "@/lib/money";
import { createClient } from "@/lib/supabase/server";
import { logOut } from "@/app/login/actions";
import { deleteItem } from "./actions";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

type Item = { id: string; title: string; amount_centimes: number; created_at: string };

export default async function AppPage() {
  await connection(); // always per request, never prerendered
  if (!hasSupabase) redirect("/login");
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims) redirect("/login?next=/app");
  const { data, error } = await supabase
    .from("items")
    .select("id, title, amount_centimes, created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  const items: Item[] = data ?? [];
  const total = sumCentimes(items.map((i) => i.amount_centimes));

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <span className="font-display text-lg font-semibold">{site.name}</span>
          <form action={logOut}><Button variant="ghost" size="lg" type="submit"><LogOut />Log out</Button></form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-4 py-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card><CardHeader><CardTitle className="text-sm font-medium text-muted-foreground">Items</CardTitle></CardHeader><CardContent className="font-display text-3xl font-semibold">{items.length}</CardContent></Card>
          <Card><CardHeader><CardTitle className="text-sm font-medium text-muted-foreground">Total</CardTitle></CardHeader><CardContent className="font-display text-3xl font-semibold">{formatMAD(total)}</CardContent></Card>
        </div>
        <Card>
          <CardHeader><CardTitle>Add an item</CardTitle></CardHeader>
          <CardContent><AddItemForm /></CardContent>
        </Card>
        {error ? (
          <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">We could not load your data. Refresh the page; if it continues, tell your AI: &quot;the dashboard cannot load items&quot;.</p>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border px-6 py-14 text-center">
            <Inbox className="size-10 text-muted-foreground" />
            <p className="mt-3 font-medium">Nothing here yet</p>
            <p className="text-sm text-muted-foreground">Add your first item above.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-4 px-4 py-3">
                <span className="min-w-0 truncate font-medium">{item.title}</span>
                <span className="flex items-center gap-2">
                  <span className="tabular-nums text-muted-foreground">{formatMAD(item.amount_centimes)}</span>
                  <form action={deleteItem}>
                    <input type="hidden" name="id" value={item.id} />
                    <Button variant="ghost" size="icon-lg" type="submit" aria-label={`Delete ${item.title}`}><Trash2 /></Button>
                  </form>
                </span>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

// Reads the request (cookies / search params): render on demand.
export const instant = false;
