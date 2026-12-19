import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.email("Enter a valid email address.").max(200),
  password: z.string().min(8, "Password: at least 8 characters.").max(72),
});

export const itemSchema = z.object({
  title: z.string().trim().min(1, "Write a title.").max(120, "Title: 120 characters maximum."),
  amount: z.coerce.number().min(0, "Amount cannot be negative.").max(1_000_000, "Amount too large."),
});

export function firstError(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the form.";
}
