// Money is stored in centimes (integers) to avoid rounding errors. 1 MAD = 100 centimes.
export function toCentimes(mad: number): number {
  if (!Number.isFinite(mad) || mad < 0) throw new Error("Amount must be a positive number");
  return Math.round(mad * 100);
}

export function formatMAD(centimes: number, locale = "fr-MA"): string {
  return `${new Intl.NumberFormat(locale, { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(centimes / 100)} MAD`;
}

export function sumCentimes(values: number[]): number {
  return values.reduce((total, v) => total + v, 0);
}
