import type { DictionaryRepository } from "@/application/interfaces/dictionary-repository.js";
import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import type { PartOfSpeech } from "@/domain/entities/token.js";

export class InMemoryDictionaryRepository implements DictionaryRepository {
  private readonly entries: DictionaryEntry[] = [];

  add(entry: DictionaryEntry): Promise<void> {
    const existing = this.entries.find(
      (item) => item.surface === entry.surface && item.partOfSpeech === entry.partOfSpeech
    );

    if (existing) {
      existing.weight += entry.weight;
      return Promise.resolve();
    }

    this.entries.push({ ...entry, details: { ...entry.details } });

    return Promise.resolve();
  }

  async addMany(entries: DictionaryEntry[]): Promise<void> {
    for (const entry of entries) {
      await this.add({ ...entry, details: { ...entry.details } });
    }
  }

  find(surface: string, partOfSpeech: PartOfSpeech): Promise<DictionaryEntry | undefined> {
    const entry = this.entries.find(
      (item) => item.surface === surface && item.partOfSpeech === partOfSpeech
    );

    return Promise.resolve(entry ? { ...entry, details: { ...entry.details } } : undefined);
  }

  findAll(): Promise<DictionaryEntry[]> {
    return Promise.resolve(
      this.entries.map((entry) => ({ ...entry, details: { ...entry.details } }))
    );
  }
}
