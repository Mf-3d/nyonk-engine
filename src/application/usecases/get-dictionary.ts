import type { DictionaryRepository } from "@/application/interfaces/dictionary-repository.js";
import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";

export class GetDictionaryUseCase {
  constructor(private readonly dictionaryRepository: DictionaryRepository) {}

  execute(): Promise<DictionaryEntry[]> {
    return this.dictionaryRepository.findAll();
  }
}
