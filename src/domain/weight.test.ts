import { describe, expect, it } from "vitest";
import { canLogThisWeek, weeklyChange } from "./weight";

describe("canLogThisWeek", () => {
  it("allows the first log", () => {
    expect(canLogThisWeek(null, new Date("2026-11-25T08:00:00Z"))).toBe(true);
  });

  it("blocks a second log in the same week", () => {
    const monday = new Date("2026-11-23T08:00:00Z");
    const wednesday = new Date("2026-11-25T08:00:00Z");
    expect(canLogThisWeek(monday, wednesday)).toBe(false);
  });

  it("allows a log once the new week starts", () => {
    const saturday = new Date("2026-11-28T08:00:00Z");
    const sunday = new Date("2026-11-29T08:00:00Z");
    expect(canLogThisWeek(saturday, sunday)).toBe(true);
  });
});

describe("weeklyChange", () => {
  it("is null for the first log", () => {
    expect(weeklyChange(null, 72)).toBeNull();
  });

  it("rounds to 0.1 kg", () => {
    expect(weeklyChange(72.46, 71.9)).toBe(-0.6);
  });
});
