export { LearnTextUseCase } from "@/application/usecases/learn-text.js";
export { GenerateTextUseCase } from "@/application/usecases/generate-text.js";

export { TextGenerator } from "@/domain/services/text-generator.js";

export { JsonDictionaryRepository } from "@/infrastructure/repositories/json-dictionary-repository.js";
export { JsonTemplateRepository } from "@/infrastructure/repositories/json-template-repository.js";

export type { Tokenizer } from "@/application/interfaces/tokenizer.js";
export type { DictionaryRepository } from "@/application/interfaces/dictionary-repository.js";
export type { TemplateRepository } from "@/application/interfaces/template-repository.js";