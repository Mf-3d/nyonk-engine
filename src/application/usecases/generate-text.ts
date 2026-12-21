import type { TextGenerator } from "@/domain/services/text-generator.js";
import type { DictionaryRepository } from "../interfaces/dictionary-repository.js";
import type { TemplateRepository } from "../interfaces/template-repository.js";

export class GenerateTextUseCase {
  constructor(
    private readonly templateRepository: TemplateRepository,
    private readonly dictionaryRepository: DictionaryRepository,
    private readonly textGenerator: TextGenerator,
  ) {}

  async execute(): Promise<string> {
    const templates = await this.templateRepository.findAll();
    const entries = await this.dictionaryRepository.findAll();

    return this.textGenerator.generate(templates, entries);
  }
}