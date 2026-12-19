import { describe, expect, it } from "vitest";
import { formatMAD, sumCentimes, toCentimes } from "./money";

describe("money", () => {
  it("converts MAD to centimes without float errors", () => {
    expect(toCentimes(99.99)).toBe(9999);
    expect(toCentimes(0.1 + 0.2)).toBe(30);
  });
  it("refuses negative or invalid amounts", () => {
    expect(() => toCentimes(-1)).toThrow();
    expect(() => toCentimes(Number.NaN)).toThrow();
  });
  it("sums centimes", () => {
    expect(sumCentimes([12000, 4500, -5000])).toBe(11500);
    expect(sumCentimes([])).toBe(0);
  });
  it("formats for display", () => {
    expect(formatMAD(9900)).toMatch(/^99\sMAD$/);
  });
});
