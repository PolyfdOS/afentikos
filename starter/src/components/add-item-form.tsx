"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addItem, type ItemState } from "@/app/app/actions";

export function AddItemForm() {
  const [state, action, pending] = useActionState<ItemState, FormData>(addItem, {});
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.ok) {
      toast.success("Saved");
      form.current?.reset();
    }
  }, [state]);
  return (
    <form ref={form} action={action} className="grid gap-3 sm:grid-cols-[1fr_160px_auto] sm:items-end" noValidate>
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" maxLength={120} required className="h-11" placeholder="e.g. Haircut for Youssef" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="amount">Amount (MAD)</Label>
        <Input id="amount" name="amount" type="number" inputMode="decimal" min={0} step="0.01" required className="h-11" placeholder="50" />
      </div>
      <Button type="submit" disabled={pending} className="h-11">{pending ? "Saving..." : "Add"}</Button>
      {state.error && <p role="alert" className="text-sm text-destructive sm:col-span-3">{state.error}</p>}
    </form>
  );
}
