import { describe, expect, it } from "vitest";
import { sameWeek, weekStart } from "./week";

describe("week", () => {
  it("starts on Saturday", () => {
    // Wednesday 1405/09/04 → Saturday 1405/08/30
    expect(weekStart(new Date("2026-11-25T09:00:00Z"))).toBe("2026-11-21");
  });

  it("turns at midnight in Tehran, not in UTC", () => {
    const fridayNight = new Date("2026-11-27T20:00:00Z"); // Friday 23:30 in Tehran
    const saturdayEarly = new Date("2026-11-27T21:00:00Z"); // Saturday 00:30 in Tehran
    expect(sameWeek(fridayNight, saturdayEarly)).toBe(false);
  });

  it("keeps Saturday and Sunday in the same week", () => {
    expect(sameWeek(new Date("2026-11-28T10:00:00Z"), new Date("2026-11-29T10:00:00Z"))).toBe(true);
  });
});
