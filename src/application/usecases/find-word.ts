import type { PartOfSpeech } from "@/domain/entities/token.js";
import type { DictionaryRepository } from "../interfaces/dictionary-repository.js";
import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";

export class FindWordUseCase {
  constructor(private readonly dictionaryRepository: DictionaryRepository) {}

  async execute(surface: string, partOfSpeech: PartOfSpeech): Promise<DictionaryEntry | undefined> {
    return this.dictionaryRepository.find(surface, partOfSpeech);
  }
}
