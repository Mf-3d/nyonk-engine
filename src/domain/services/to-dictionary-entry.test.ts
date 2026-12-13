import { describe, expect, it } from "vitest";

import type { Token } from "../../domain/entities/token.js";
import { toDictionaryEntry } from "./to-dictionary-entry.js";

describe("toDictionaryEntry", () => {
  it("Converts Token to DictionaryEntry", () => {
    const token: Token = {
      surface: "良い",
      partOfSpeech: "形容詞",
      details: {
        pos1: "形容詞",
        pos2: "自立",
        pos3: "*",
        pos4: "*",
        conjugatedType: "形容詞・アウオ段",
        conjugatedForm: "基本形",
        baseForm: "良い",
        reading: "ヨイ",
        pronunciation: "ヨイ",
      },
    };

    expect(toDictionaryEntry(token)).toEqual({
      surface: "良い",
      partOfSpeech: "形容詞",
      details: token.details,
      weight: 1,
    });
  });
});