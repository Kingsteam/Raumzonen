import { describe, expect, it } from "vitest";
import { istTier, profilbild } from "./figur";
import type { LiveFigur } from "./types";

const figur = (mehr: Partial<LiveFigur>): LiveFigur => ({ id: 1, sensor_id: 1, x: 0, y: 0, gehalten: false, bewegt: false, art: null, tags: [], spur: [], ...mehr }) as LiveFigur;

describe("figur", () => {
  it("Punkt ohne Zuordnung oder ohne Bild", () => {
    expect(profilbild(figur({}), 0, 0, 10, "red")).toBeNull();
    expect(profilbild(figur({ bewohner: { name: "A", bild: null, tier: false } }), 0, 0, 10, "red")).toBeNull();
  });
  it("Bild mit Zuordnung", () => {
    expect(profilbild(figur({ bewohner: { name: "A", bild: "/x.png", tier: false } }), 0, 0, 10, "red")).not.toBeNull();
  });
  it("Zuordnung entscheidet über die Art", () => {
    expect(istTier(figur({ tags: ["hund"], bewohner: { name: "A", bild: null, tier: false } }))).toBe(false);
    expect(istTier(figur({ art: "pet" }))).toBe(true);
  });
});
