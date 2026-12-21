import type { DictionaryRepository } from "@/application/interfaces/dictionary-repository.js";
import type { Tokenizer } from "@/application/interfaces/tokenizer.js";
import { toDictionaryEntry } from "@/domain/services/to-dictionary-entry.js";

export class LearnTextUseCase {
  constructor(
    private readonly tokenizer: Tokenizer,
    private readonly dictionaryRepository: DictionaryRepository
  ) {}

  async execute(text: string): Promise<void> {
    const tokens = await this.tokenizer.tokenize(text);

    const entries = tokens
      .filter((token) => token.surface.trim().length > 0)
      .map(toDictionaryEntry);

    await this.dictionaryRepository.addMany(entries);
  }
}
