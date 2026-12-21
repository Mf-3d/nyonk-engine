import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import type { PartOfSpeech } from "@/domain/entities/token.js";
import { describe, expect, it, vi } from "vitest";
import { GenerateTextUseCase } from "./generate-text.js";
import type { DictionaryRepository } from "../interfaces/dictionary-repository.js";

describe("GenerateTextUseCase", () => {
  it("Generates text using repositories", async () => {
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
        weight: 1,
      },
    ];

    const templateRepository = {
      findAll: vi.fn().mockResolvedValue(templates),
    };

    const dictionaryRepository = {
      findAll: vi.fn().mockResolvedValue(entries),
    } as unknown as DictionaryRepository;

    const textGenerator = {
      generate: vi.fn().mockReturnValue("猫"),
    };

    const useCase = new GenerateTextUseCase(
      templateRepository,
      dictionaryRepository,
      textGenerator
    );

    await expect(useCase.execute()).resolves.toBe("猫");

    expect(templateRepository.findAll).toHaveBeenCalledOnce();
    expect(dictionaryRepository.findAll).toHaveBeenCalledOnce();
    expect(textGenerator.generate).toHaveBeenCalledWith(templates, entries);
  });

  it("Propagates template repository errors", async () => {
    const error = new Error("Template repository error");

    const templateRepository = {
      findAll: vi.fn().mockRejectedValue(error),
    };

    const dictionaryRepository = {
      findAll: vi.fn(),
    } as unknown as DictionaryRepository;

    const textGenerator = {
      generate: vi.fn(),
    };

    const useCase = new GenerateTextUseCase(
      templateRepository,
      dictionaryRepository,
      textGenerator
    );

    await expect(useCase.execute()).rejects.toThrow(error);

    expect(dictionaryRepository.findAll).not.toHaveBeenCalled();
    expect(textGenerator.generate).not.toHaveBeenCalled();
  });

  it("Propagates dictionary repository errors", async () => {
    const error = new Error("Dictionary repository error");

    const templateRepository = {
      findAll: vi.fn().mockResolvedValue([["名詞"]]),
    };

    const dictionaryRepository = {
      findAll: vi.fn().mockRejectedValue(error),
    } as unknown as DictionaryRepository;

    const textGenerator = {
      generate: vi.fn(),
    };

    const useCase = new GenerateTextUseCase(
      templateRepository,
      dictionaryRepository,
      textGenerator
    );

    await expect(useCase.execute()).rejects.toThrow(error);

    expect(templateRepository.findAll).toHaveBeenCalledOnce();
    expect(textGenerator.generate).not.toHaveBeenCalled();
  });

  it("Propagates text generator errors", async () => {
    const error = new Error("Text generation error");

    const templateRepository = {
      findAll: vi.fn().mockResolvedValue([["名詞"]]),
    };

    const dictionaryRepository = {
      findAll: vi.fn().mockResolvedValue([]),
    } as unknown as DictionaryRepository;

    const textGenerator = {
      generate: vi.fn().mockImplementation(() => {
        throw error;
      }),
    };

    const useCase = new GenerateTextUseCase(
      templateRepository,
      dictionaryRepository,
      textGenerator
    );

    await expect(useCase.execute()).rejects.toThrow(error);

    expect(templateRepository.findAll).toHaveBeenCalledOnce();
    expect(dictionaryRepository.findAll).toHaveBeenCalledOnce();
  });
});
