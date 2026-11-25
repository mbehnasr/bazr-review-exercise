/** Persian digits and numbers. Every number a person sees goes through here. */

const FA = "۰۱۲۳۴۵۶۷۸۹";

export function toFa(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => FA[Number(d)]!);
}

/** Persian or Arabic-Indic digits → ASCII. */
export function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

/**
 * A number as people type it on a phone: Persian or Latin digits, with «٫», «/» or «.» as the
 * decimal point. Returns NaN when it is not a number.
 */
export function parseFaNumber(input: string): number {
  const s = toLatinDigits(input.trim()).replace(/[٫/]/, ".");
  return /^\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}

const decimal = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 1 });

/** «۷۲٫۵» */
export function formatDecimal(n: number): string {
  return decimal.format(n);
}

/** «۷۲٫۵ کیلوگرم» */
export function formatKg(n: number): string {
  return `${formatDecimal(n)} کیلوگرم`;
}
