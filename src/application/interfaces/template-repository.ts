import type { PartOfSpeech } from "@/domain/entities/token.js";

export interface TemplateRepository {
  findAll(): Promise<PartOfSpeech[][]>;
}
