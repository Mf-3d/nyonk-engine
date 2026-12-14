import { describe, expect, it, vi } from "vitest";

import type { DictionaryRepository } from "@/application/interfaces/dictionary-repository.js";
import type { Tokenizer } from "@/application/interfaces/tokenizer.js";
import type { Token } from "@/domain/entities/token.js";

import { LearnTextUseCase } from "./learn-text.js";

describe("LearnTextUseCase", () => {
  it("Tokenizes text and add dictionary entries", async () => {
    const tokens: Token[] = [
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
      },
    ];

    const tokenizer: Tokenizer = {
      tokenize: vi.fn().mockResolvedValue(tokens),
    };

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn(),
      findAll: vi.fn(),
    };

    const useCase = new LearnTextUseCase(tokenizer, dictionaryRepository);

    await useCase.execute("猫");

    expect(tokenizer.tokenize).toHaveBeenCalledWith("猫");
    expect(dictionaryRepository.addMany).toHaveBeenCalledWith([
      {
        ...tokens[0],
        weight: 1,
      },
    ]);
  });

  it("Adds multiple dictionary entries", async () => {
    const tokens: Token[] = [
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
      },
      {
        surface: "が",
        partOfSpeech: "助詞",
        details: {
          pos1: "助詞",
          pos2: "格助詞",
          pos3: "一般",
          pos4: "*",
          conjugatedType: "*",
          conjugatedForm: "*",
          baseForm: "が",
          reading: "ガ",
          pronunciation: "ガ",
        },
      },
      {
        surface: "好き",
        partOfSpeech: "形容動詞",
        details: {
          pos1: "形容動詞",
          pos2: "自立",
          pos3: "*",
          pos4: "*",
          conjugatedType: "形容動詞・ナ行",
          conjugatedForm: "基本形",
          baseForm: "好きだ",
          reading: "スキ",
          pronunciation: "スキ",
        },
      },
    ];

    const tokenizer: Tokenizer = {
      tokenize: vi.fn().mockResolvedValue(tokens),
    };

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn(),
      findAll: vi.fn(),
    };

    const useCase = new LearnTextUseCase(tokenizer, dictionaryRepository);

    await useCase.execute("猫が好き");

    expect(dictionaryRepository.addMany).toHaveBeenCalledWith(
      tokens.map((token) => ({
        ...token,
        weight: 1,
      }))
    );
  });

  it("Adds an empty array when no tokens are returned", async () => {
    const tokens: Token[] = [];

    const tokenizer: Tokenizer = {
      tokenize: vi.fn().mockResolvedValue(tokens),
    };

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn(),
      findAll: vi.fn(),
    };

    const useCase = new LearnTextUseCase(tokenizer, dictionaryRepository);

    await useCase.execute("");

    expect(dictionaryRepository.addMany).toHaveBeenCalledWith([]);
  });

  it("Propagates an error when tokenization fails", async () => {
    const error = new Error("Tokenization failed");

    const tokenizer: Tokenizer = {
      tokenize: vi.fn().mockRejectedValue(error),
    };

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn(),
      findAll: vi.fn(),
    };

    const useCase = new LearnTextUseCase(tokenizer, dictionaryRepository);

    await expect(useCase.execute("猫")).rejects.toThrow("Tokenization failed");

    expect(dictionaryRepository.addMany).not.toHaveBeenCalled();
  });
});
