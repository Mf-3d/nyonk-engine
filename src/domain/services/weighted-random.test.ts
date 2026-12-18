import { describe } from "node:test";
import { expect, it, vi } from "vitest";
import { weightedRandom } from "./weighted-random.js";

describe("weightedRandom()", () => {
  it("Returns undefined when items is empty", () => {
    expect(weightedRandom([])).toBeUndefined();
  });

  it("Returns the only item", () => {
    const items = [{ value: "猫", weight: 1 }];

    expect(weightedRandom(items)).toBe(items[0]);
  });

  it.each([0, -1, NaN, Infinity, -Infinity])("Throws an error when weight is %s", (weight) => {
    const items = [{ value: "猫", weight }];

    expect(() => weightedRandom(items)).toThrow();
  });

  it("Selects an item based on its weight", () => {
    const items = [
      { value: "猫", weight: 10 },
      { value: "犬", weight: 5 },
      { value: "鳥", weight: 5 },
    ];

    vi.spyOn(Math, "random").mockReturnValue(0.6);

    expect(weightedRandom(items)).toBe(items[1]);
  });

  it("Selects the first item when random is 0", () => {
    const items = [
      { value: "猫", weight: 10 },
      { value: "犬", weight: 5 },
      { value: "鳥", weight: 5 },
    ];

    vi.spyOn(Math, "random").mockReturnValue(0);

    expect(weightedRandom(items)).toBe(items[0]);
  });

  it("Selects the last item when random is close to 1", () => {
    const items = [
      { value: "猫", weight: 10 },
      { value: "犬", weight: 5 },
      { value: "鳥", weight: 5 },
    ];

    vi.spyOn(Math, "random").mockReturnValue(0.9);

    expect(weightedRandom(items)).toBe(items[2]);
  });

  it("Should not modify the original array", () => {
    const items = [
      { value: "猫", weight: 10 },
      { value: "犬", weight: 5 },
      { value: "鳥", weight: 5 },
    ];
    const original = [...items];

    weightedRandom(items);

    expect(items).toEqual(original);
  });

  it("Throws an error when total weight is not finite", () => {
    const items = [
      { value: "猫", weight: Number.MAX_VALUE },
      { value: "犬", weight: Number.MAX_VALUE },
    ];

    expect(() => weightedRandom(items)).toThrow();
  });
});
