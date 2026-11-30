import { describe, expect, it } from "vitest";
import { photos } from "@/content/photos.generated";

describe("photo manifest", () => {
  it("has alt text, credit and a responsive width set for every photo", () => {
    const all = Object.values(photos).flat();
    expect(all.length).toBeGreaterThanOrEqual(56);
    for (const p of all) {
      expect(p.alt.length).toBeGreaterThan(10);
      expect(p.credit).toBeTruthy();
      expect(p.url).toMatch(/^https:\/\/unsplash\.com\//);
      expect(p.widths.length).toBeGreaterThan(0);
    }
  });
});
