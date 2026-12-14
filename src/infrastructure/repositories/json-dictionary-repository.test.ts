import { mkdtemp, rm, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { JsonDictionaryRepository } from "./json-dictionary-repository";
import type { DictionaryEntry } from "../../domain/entities/dictionary-entry";
import { isDictionaryFile } from "./formats/dictionary-file";

describe("JsonDictionaryRepository", () => {
  describe("create()", () => {
    it("Creates an empty repository when the file does not exist", async () => {
      const repository = await JsonDictionaryRepository.create("non-existent.json");

      expect(await repository.findAll()).toEqual([]);
    });

    it("Loads dictionary entries from a JSON file", async () => {
      const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
      const filePath = join(directory, "dictionary.json");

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
        weight: 1,
      };

      try {
        await writeFile(
          filePath,
          JSON.stringify({
            format: "nyonk-engine-dictionary",
            version: 1,
            entries: [entry],
          })
        );

        const repository = await JsonDictionaryRepository.create(filePath);

        expect(await repository.findAll()).toEqual([entry]);
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    });

    it("Rejects an invalid JSON file", async () => {
      const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
      const filePath = join(directory, "dictionary.json");

      try {
        await writeFile(filePath, "{ invalid json }");

        await expect(JsonDictionaryRepository.create(filePath)).rejects.toThrow();
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    });

    it("Rejects an unsupported dictionary format", async () => {
      const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
      const filePath = join(directory, "dictionary.json");

      try {
        await writeFile(
          filePath,
          JSON.stringify({
            format: "unknown",
            version: 1,
            entries: [],
          })
        );

        await expect(JsonDictionaryRepository.create(filePath)).rejects.toThrow(
          "Invalid dictionary file"
        );
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    });
  });

  describe("add()", () => {
    it("Saves a dictionary entry to a JSON file", async () => {
      const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
      const filePath = join(directory, "dictionary.json");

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
        weight: 1,
      };

      try {
        const repository = await JsonDictionaryRepository.create(filePath);

        await repository.add(entry);

        const content = await readFile(filePath, "utf-8");
        const parsed: unknown = JSON.parse(content);

        expect(isDictionaryFile(parsed)).toBe(true);

        if (isDictionaryFile(parsed)) {
          expect(parsed.entries).toEqual([entry]);
        }
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    });
  });

  describe("addMany()", () => {
    it("Saves multiple dictionary entries to a JSON file", async () => {
      const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
      const filePath = join(directory, "dictionary.json");

      const cat: DictionaryEntry = {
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
      };

      const dog: DictionaryEntry = {
        ...cat,
        surface: "犬",
        details: {
          ...cat.details,
          baseForm: "犬",
          reading: "イヌ",
          pronunciation: "イヌ",
        },
      };

      try {
        const repository = await JsonDictionaryRepository.create(filePath);

        await repository.add({ ...cat, weight: 2 });
        await repository.addMany([dog, cat]);

        const content = await readFile(filePath, "utf-8");
        const parsed: unknown = JSON.parse(content);

        expect(isDictionaryFile(parsed)).toBe(true);

        if (isDictionaryFile(parsed)) {
          expect(parsed.entries).toEqual([{ ...cat, weight: 3 }, dog]);
        }
      } finally {
        await rm(directory, { recursive: true, force: true });
      }
    });
  });

  it("Restores dictionary entries from a saved JSON file", async () => {
    const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
    const filePath = join(directory, "dictionary.json");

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
      weight: 1,
    };

    try {
      const firstRepository = await JsonDictionaryRepository.create(filePath);

      await firstRepository.add({
        ...entry,
        weight: 5,
      });

      const secondRepository = await JsonDictionaryRepository.create(filePath);

      expect(await secondRepository.findAll()).toEqual([
        {
          ...entry,
          weight: 5,
        },
      ]);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});
