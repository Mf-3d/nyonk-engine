import { readFile, writeFile } from "node:fs/promises";

import type { DictionaryRepository } from "@/application/interfaces/dictionary-repository.js";
import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import type { PartOfSpeech } from "@/domain/entities/token.js";

import { InMemoryDictionaryRepository } from "./in-memory-dictionary-repository.js";
import { type DictionaryFile, isDictionaryFile } from "./formats/dictionary-file.js";

export class JsonDictionaryRepository implements DictionaryRepository {
  private constructor(
    private readonly repository: InMemoryDictionaryRepository,
    private readonly filePath: string
  ) {}

  static async create(filePath: string): Promise<JsonDictionaryRepository> {
    const repository = new InMemoryDictionaryRepository();

    let content: string;

    try {
      content = await readFile(filePath, "utf-8");
    } catch (error) {
      if (error instanceof Error && "code" in error && error.code === "ENOENT") {
        return new JsonDictionaryRepository(repository, filePath);
      }

      throw error;
    }

    const parsed: unknown = JSON.parse(content);

    if (!isDictionaryFile(parsed)) {
      throw new Error("Invalid dictionary file");
    }

    await repository.addMany(parsed.entries);

    return new JsonDictionaryRepository(repository, filePath);
  }

  async add(entry: DictionaryEntry): Promise<void> {
    await this.repository.add(entry);
    await this.save();
  }

  async addMany(entries: DictionaryEntry[]): Promise<void> {
    await this.repository.addMany(entries);
    await this.save();
  }

  find(surface: string, partOfSpeech: PartOfSpeech): Promise<DictionaryEntry | undefined> {
    return this.repository.find(surface, partOfSpeech);
  }

  findAll(): Promise<DictionaryEntry[]> {
    return this.repository.findAll();
  }

  private async save(): Promise<void> {
    const file: DictionaryFile = {
      format: "nyonk-engine-dictionary",
      version: 1,
      entries: await this.repository.findAll(),
    };

    await writeFile(this.filePath, JSON.stringify(file, null, 2) + "\n", "utf-8");
  }
}
