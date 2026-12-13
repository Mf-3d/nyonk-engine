import { describe, expectTypeOf, it } from "vitest";
import { DictionaryEntry } from "./dictionary-entry.js";
import type { PartOfSpeech, Token } from "./token.js";

describe("DictionaryEntry", () => {
  it("Has the expected structure", () => {
    expectTypeOf<DictionaryEntry>().toEqualTypeOf<{
      surface: string;
      partOfSpeech: PartOfSpeech;
      details: Token["details"];
      weight: number;
    }>();
  });
});
