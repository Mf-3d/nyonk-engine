import { describe, expect, it } from "vitest";

import { KuromojiTokenizer } from "./kuromoji-tokenizer";

describe("KuromojiTokenizer", () => {
  it("should tokenize Japanese text", async () => {
    const tokenizer = await KuromojiTokenizer.create();

    const tokens = await tokenizer.tokenize("良い天気");

    expect(tokens).toContainEqual({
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
    });
  });
});