import type { PartOfSpeech, Token } from "./token.js";

export interface DictionaryEntry {
  surface: string;
  partOfSpeech: PartOfSpeech;
  details: Token["details"];
  weight: number;
}