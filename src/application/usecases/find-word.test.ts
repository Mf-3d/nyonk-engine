import { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import { describe, expect, it, vi } from "vitest";
import { DictionaryRepository } from "../interfaces/dictionary-repository.js";
import { FindWordUseCase } from "./find-word.js";

describe("FindWordUseCase", () => {
  it("Returns a dictionary entry when found", async () => {
    const entry: DictionaryEntry = {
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
    };

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn().mockResolvedValue(entry),
      findAll: vi.fn(),
    };

    const useCase = new FindWordUseCase(dictionaryRepository);

    await expect(useCase.execute("猫", "名詞")).resolves.toEqual(entry);

    expect(dictionaryRepository.find).toHaveBeenCalledWith("猫", "名詞");
  });

  it("Returns undefined when the dictionary entry is not found", async () => {
    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn().mockResolvedValue(undefined),
      findAll: vi.fn(),
    };

    const useCase = new FindWordUseCase(dictionaryRepository);

    await expect(useCase.execute("犬", "名詞")).resolves.toBeUndefined();

    expect(dictionaryRepository.find).toHaveBeenCalledWith("犬", "名詞");
  });

  it("Propagates an error when repository search fails", async () => {
    const error = new Error("Repository error");

    const dictionaryRepository: DictionaryRepository = {
      add: vi.fn(),
      addMany: vi.fn(),
      find: vi.fn().mockRejectedValue(error),
      findAll: vi.fn(),
    };

    const useCase = new FindWordUseCase(dictionaryRepository);

    await expect(useCase.execute("猫", "名詞")).rejects.toThrow("Repository error");
  });
});
