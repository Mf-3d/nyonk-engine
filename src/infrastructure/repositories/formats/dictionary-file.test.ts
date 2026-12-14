import { describe, expect, it } from "vitest";

import { isDictionaryFile } from "./dictionary-file.js";

describe("isDictionaryFile", () => {
  it("Accepts a valid dictionary file header", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [],
    };

    expect(isDictionaryFile(file)).toBe(true);
  });

  it("Rejects an invalid format", () => {
    const file = {
      format: "unknown",
      version: 1,
      entries: [],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Rejects an unsupported version", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 2,
      entries: [],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Rejects invalid entries", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: {},
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Accepts a valid dictionary entry", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [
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
      ],
    };

    expect(isDictionaryFile(file)).toBe(true);
  });

  it("Rejects an invalid dictionary entry", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [
        {
          surface: 123,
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
      ],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Rejects an entry with an unknown part of speech", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [
        {
          surface: "猫",
          partOfSpeech: "未知の品詞",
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
      ],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Rejects an entry without details", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [
        {
          surface: "猫",
          partOfSpeech: "名詞",
          details: undefined,
          weight: 1,
        },
      ],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Rejects an entry with an invalid weight", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [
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
          weight: 0,
        },
      ],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Rejects an entry without reading", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [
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
            pronunciation: "ネコ",
          },
          weight: 1,
        },
      ],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });

  it("Rejects an entry without pronunciation", () => {
    const file = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: [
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
          },
          weight: 1,
        },
      ],
    };

    expect(isDictionaryFile(file)).toBe(false);
  });
});
