import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import type { PartOfSpeech } from "@/domain/entities/token.js";

export interface DictionaryRepository {
  add(entry: DictionaryEntry): Promise<void>;
  addMany(entries: DictionaryEntry[]): Promise<void>;
  find(
    surface: string,
    partOfSpeech: PartOfSpeech,
  ): Promise<DictionaryEntry | undefined>;
  findAll(): Promise<DictionaryEntry[]>;
}