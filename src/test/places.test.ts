import { describe, it, expect } from "vitest";
import { filterPlaces, SEED_PLACES } from "@/lib/places";

describe("filterPlaces", () => {
  it("filters by category", () => {
    expect(filterPlaces(SEED_PLACES, "", "Cafes").every((p) => p.category === "Cafes")).toBe(true);
  });
  it("searches name or neighborhood", () => {
    expect(filterPlaces(SEED_PLACES, "sellwood", "All").map((p) => p.id)).toEqual(["elm-walk"]);
    expect(filterPlaces(SEED_PLACES, "fern cup", "All").map((p) => p.id)).toEqual(["fern-cup"]);
    expect(filterPlaces(SEED_PLACES, "sellwood", "Cafes")).toEqual([]);
  });
});
