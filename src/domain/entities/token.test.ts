import { describe, expectTypeOf, it } from "vitest";
import type { PartOfSpeech, Token } from "./token.js";

describe("Token", () => {
  it("Has the expected structure", () => {
    expectTypeOf<Token>().toEqualTypeOf<{
      surface: string;
      partOfSpeech: PartOfSpeech;
      details: {
        pos1: string;
        pos2: string;
        pos3: string;
        pos4: string;
        conjugatedType: string;
        conjugatedForm: string;
        baseForm: string;
        reading: string | undefined;
        pronunciation: string | undefined;
      };
    }>();
  });

  it("Accepts valid parts of speech", () => {
    expectTypeOf<"名詞">().toExtend<PartOfSpeech>();
  });
});
