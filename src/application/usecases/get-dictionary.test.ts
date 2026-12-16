import { describe, expect, it, vi } from "vitest";
import { GetDictionaryUseCase } from "./get-dictionary.js";
import { DictionaryRepository } from "../interfaces/dictionary-repository.js";
import { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";

describe("GetDictionaryUseCase", () => {
  it("Returns all dictionary entries", async () => {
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
        weight: 2,
      },
    ];

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn(),
      findAll: vi.fn().mockResolvedValue(entries),
    };

    const useCase = new GetDictionaryUseCase(dictionaryRepository);

    await expect(useCase.execute()).resolves.toEqual(entries);

    expect(dictionaryRepository.findAll).toHaveBeenCalledOnce();
  });

  it("Returns an empty array when the dictionary is empty", async () => {
    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn(),
      findAll: vi.fn().mockResolvedValue([]),
    };

    const useCase = new GetDictionaryUseCase(dictionaryRepository);

    await expect(useCase.execute()).resolves.toEqual([]);

    expect(dictionaryRepository.findAll).toHaveBeenCalledOnce();
  });

  it("Propagates an error when retrieving the dictionary fails", async () => {
    const error = new Error("Repository error");

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn(),
      findAll: vi.fn().mockRejectedValue(error),
    };

    const useCase = new GetDictionaryUseCase(dictionaryRepository);

    await expect(useCase.execute()).rejects.toThrow("Repository error");
  });
});
