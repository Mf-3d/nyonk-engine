import { afterEach, describe, expect, it, vi } from "vitest";
import { TextGenerator } from "./text-generator.js";
import { PartOfSpeech } from "../entities/token.js";
import { DictionaryEntry } from "../entities/dictionary-entry.js";

describe("TextGenerator", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("Generates text based on a template", () => {
    const templates: PartOfSpeech[][] = [["名詞", "助詞", "動詞"]];

    const entries: DictionaryEntry[] = [
      {
        surface: "猫",
        partOfSpeech: "名詞",
        details: {
          pos1: "名詞",
          pos2: "一般",
          pos3: "*",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "猫",
          reading: "ネコ",
          pronunciation: "ネコ",
        },
        weight: 1,
      },
      {
        surface: "が",
        partOfSpeech: "助詞",
        details: {
          pos1: "助詞",
          pos2: "格助詞",
          pos3: "*",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "が",
          reading: "ガ",
          pronunciation: "ガ",
        },
        weight: 1,
      },
      {
        surface: "眠る",
        partOfSpeech: "動詞",
        details: {
          pos1: "動詞",
          pos2: "自立",
          pos3: "*",
          pos4: "*",
          conjugatedType: "五段・ラ行",
          conjugatedForm: "基本形",
          baseForm: "眠る",
          reading: "ネムル",
          pronunciation: "ネムル",
        },
        weight: 1,
      },
    ] as const;

    const generator = new TextGenerator();

    const result = generator.generate(templates, [...entries]);

    expect(result).toBe("猫が眠る");
  });

  it("Throws an error when no dictionary entries are found for a part of speech", () => {
    const templates: PartOfSpeech[][] = [["名詞", "助詞"]];
    const entries: DictionaryEntry[] = [
      {
        surface: "猫",
        partOfSpeech: "名詞",
        details: {
          pos1: "名詞",
          pos2: "一般",
          pos3: "*",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "猫",
          reading: "ネコ",
          pronunciation: "ネコ",
        },
        weight: 1,
      },
    ];

    const generator = new TextGenerator();

    expect(() => generator.generate(templates, entries)).toThrow(
      "No dictionary entries found for part of speech: 助詞"
    );
  });

  it("Selects a template randomly", () => {
    const templates: PartOfSpeech[][] = [["名詞"], ["動詞"]];

    const entries: DictionaryEntry[] = [
      {
        surface: "猫",
        partOfSpeech: "名詞",
        details: {
          pos1: "名詞",
          pos2: "一般",
          pos3: "*",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "猫",
          reading: "ネコ",
          pronunciation: "ネコ",
        },
        weight: 1,
      },
      {
        surface: "眠る",
        partOfSpeech: "動詞",
        details: {
          pos1: "動詞",
          pos2: "自立",
          pos3: "*",
          pos4: "*",
          conjugatedType: "五段・ラ行",
          conjugatedForm: "基本形",
          baseForm: "眠る",
          reading: "ネムル",
          pronunciation: "ネムル",
        },
        weight: 1,
      },
    ] as const;

    vi.spyOn(Math, "random").mockReturnValue(0.75);

    const generator = new TextGenerator();

    expect(generator.generate(templates, entries)).toBe("眠る");
  });

  it("Selects a dictionary entry based on its weight", () => {
    const templates: PartOfSpeech[][] = [["名詞"]];

    const entries: DictionaryEntry[] = [
      {
        surface: "猫",
        partOfSpeech: "名詞",
        details: {
          pos1: "名詞",
          pos2: "一般",
          pos3: "*",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "猫",
          reading: "ネコ",
          pronunciation: "ネコ",
        },
        weight: 3,
      },
      {
        surface: "犬",
        partOfSpeech: "名詞",
        details: {
          pos1: "名詞",
          pos2: "一般",
          pos3: "*",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "犬",
          reading: "イヌ",
          pronunciation: "イヌ",
        },
        weight: 1,
      },
    ] as const;

    vi.spyOn(Math, "random").mockReturnValue(0.9);

    const generator = new TextGenerator();

    expect(generator.generate(templates, entries)).toBe("犬");
  });

  it("Throws an error when templates are empty", () => {
    const templates: PartOfSpeech[][] = [];
    const entries: DictionaryEntry[] = [];

    const generator = new TextGenerator();

    expect(() => generator.generate(templates, entries)).toThrow("No templates available");
  });

  it("Generates text in the order of the template", () => {
    const templates: PartOfSpeech[][] = [["動詞", "名詞"]];

    const entries: DictionaryEntry[] = [
      {
        surface: "猫",
        partOfSpeech: "名詞",
        details: {
          pos1: "名詞",
          pos2: "一般",
          pos3: "*",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "猫",
          reading: "ネコ",
          pronunciation: "ネコ",
        },
        weight: 1,
      },
      {
        surface: "眠る",
        partOfSpeech: "動詞",
        details: {
          pos1: "動詞",
          pos2: "自立",
          pos3: "*",
          pos4: "*",
          conjugatedType: "五段・ラ行",
          conjugatedForm: "基本形",
          baseForm: "眠る",
          reading: "ネムル",
          pronunciation: "ネムル",
        },
        weight: 1,
      },
    ];

    const generator = new TextGenerator();

    expect(generator.generate(templates, entries)).toBe("眠る猫");
  });
});
