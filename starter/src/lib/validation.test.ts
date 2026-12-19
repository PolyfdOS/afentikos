import { describe, expect, it } from "vitest";
import { credentialsSchema, itemSchema } from "./validation";

describe("validation", () => {
  it("accepts a normal item and trims the title", () => {
    expect(itemSchema.parse({ title: "  Haircut ", amount: "50" })).toEqual({ title: "Haircut", amount: 50 });
  });
  it("refuses empty, negative and huge values", () => {
    expect(itemSchema.safeParse({ title: "", amount: 1 }).success).toBe(false);
    expect(itemSchema.safeParse({ title: "x", amount: -3 }).success).toBe(false);
    expect(itemSchema.safeParse({ title: "x", amount: 9_999_999 }).success).toBe(false);
  });
  it("keeps attack text as plain data (React renders it as text)", () => {
    const attack = `<img src=x onerror="alert('hacked')">`;
    expect(itemSchema.parse({ title: attack, amount: 1 }).title).toBe(attack);
  });
  it("checks email and password", () => {
    expect(credentialsSchema.safeParse({ email: "a@b.co", password: "12345678" }).success).toBe(true);
    expect(credentialsSchema.safeParse({ email: "nope", password: "12345678" }).success).toBe(false);
    expect(credentialsSchema.safeParse({ email: "a@b.co", password: "short" }).success).toBe(false);
  });
});
