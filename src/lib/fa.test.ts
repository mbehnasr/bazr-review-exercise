import { describe, expect, it } from "vitest";
import { formatKg, parseFaNumber, toFa } from "./fa";

describe("fa", () => {
  it("writes Persian digits", () => {
    expect(toFa(1405)).toBe("۱۴۰۵");
  });

  it("reads what people type", () => {
    expect(parseFaNumber("۷۲٫۵")).toBe(72.5);
    expect(parseFaNumber("72.5")).toBe(72.5);
    expect(parseFaNumber("۷۲/۵")).toBe(72.5);
    expect(parseFaNumber(" ۸۰ ")).toBe(80);
    expect(parseFaNumber("هشتاد")).toBeNaN();
    expect(parseFaNumber("")).toBeNaN();
  });

  it("formats kilograms", () => {
    expect(formatKg(72.5)).toBe("۷۲٫۵ کیلوگرم");
  });
});
