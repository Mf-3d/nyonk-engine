import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import type { Token } from "@/domain/entities/token.js";
import { isPartOfSpeech } from "@/domain/services/is-part-of-speech.js";

export interface DictionaryFile {
  format: "nyonk-engine-dictionary";
  version: 1;
  entries: DictionaryEntry[];
}

export function isDictionaryFile(value: unknown): value is DictionaryFile {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const file = value as Record<string, unknown>;

  return (
    file.format === "nyonk-engine-dictionary" &&
    file.version === 1 &&
    Array.isArray(file.entries) &&
    file.entries.every(isDictionaryEntry)
  );
}

function isDictionaryEntry(value: unknown): value is DictionaryEntry {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const entry = value as Record<string, unknown>;

  return (
    typeof entry.surface === "string" &&
    typeof entry.partOfSpeech === "string" &&
    isPartOfSpeech(entry.partOfSpeech) &&
    isTokenDetails(entry.details) &&
    typeof entry.weight === "number" &&
    Number.isFinite(entry.weight) &&
    entry.weight >= 1
  );
}

function isTokenDetails(value: unknown): value is Token["details"] {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const details = value as Record<string, unknown>;

  return (
    typeof details.pos1 === "string" &&
    typeof details.pos2 === "string" &&
    typeof details.pos3 === "string" &&
    typeof details.pos4 === "string" &&
    typeof details.conjugatedType === "string" &&
    typeof details.conjugatedForm === "string" &&
    typeof details.baseForm === "string" &&
    "reading" in details &&
    (typeof details.reading === "string" || details.reading === undefined) &&
    "pronunciation" in details &&
    (typeof details.pronunciation === "string" || details.pronunciation === undefined)
  );
}
