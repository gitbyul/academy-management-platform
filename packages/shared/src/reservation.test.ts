import { describe, expect, it } from "vitest";
import { overlaps, phoneNumberSchema } from "./index.js";

describe("reservation helpers", () => {
  it("detects overlapping time ranges", () => {
    expect(
      overlaps(
        { startsAt: new Date("2026-06-01T10:00:00Z"), endsAt: new Date("2026-06-01T11:00:00Z") },
        { startsAt: new Date("2026-06-01T10:30:00Z"), endsAt: new Date("2026-06-01T11:30:00Z") }
      )
    ).toBe(true);
  });

  it("allows adjacent time ranges", () => {
    expect(
      overlaps(
        { startsAt: new Date("2026-06-01T10:00:00Z"), endsAt: new Date("2026-06-01T11:00:00Z") },
        { startsAt: new Date("2026-06-01T11:00:00Z"), endsAt: new Date("2026-06-01T12:00:00Z") }
      )
    ).toBe(false);
  });

  it("validates Korean mobile phone numbers", () => {
    expect(phoneNumberSchema.safeParse("01012345678").success).toBe(true);
    expect(phoneNumberSchema.safeParse("0212345678").success).toBe(false);
  });
});
