import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import type { Token } from "@/domain/entities/token.js";

export function toDictionaryEntry(token: Token): DictionaryEntry {
  return {
    surface: token.surface,
    partOfSpeech: token.partOfSpeech,
    details: token.details,
    weight: 1,
  };
}