import type { DictionaryEntry } from "@/domain/entities/dictionary-entry.js";
import type { PartOfSpeech } from "@/domain/entities/token.js";
import { weightedRandom } from "./weighted-random.js";

export class TextGenerator {
  generate(templates: PartOfSpeech[][], entries: DictionaryEntry[]): string {
    if (templates.length === 0) {
      throw new Error("No templates available");
    }

    const template = templates[Math.floor(Math.random() * templates.length)];

    if (!template) {
      throw new Error("Failed to select a template");
    }

    const words = template.map((partOfSpeech) => {
      const candidates = entries.filter((entry) => entry.partOfSpeech === partOfSpeech);

      const selected = weightedRandom(candidates);

      if (!selected) {
        throw new Error(`No dictionary entries found for part of speech: ${partOfSpeech}`);
      }

      return selected.surface;
    });

    return words.join("");
  }
}
