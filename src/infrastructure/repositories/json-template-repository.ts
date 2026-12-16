import type { TemplateRepository } from "@/application/interfaces/template-repository.js";
import type { PartOfSpeech } from "@/domain/entities/token.js";
import { readFile } from "node:fs/promises";
import { isTemplateFile } from "./formats/template-file.js";

export class JsonTemplateRepository implements TemplateRepository {
  private constructor(private readonly templates: PartOfSpeech[][]) {}

  static async create(filePath: string): Promise<JsonTemplateRepository> {
    const content: string = await readFile(filePath, "utf-8");

    const parsed: unknown = JSON.parse(content);

    if (!isTemplateFile(parsed)) {
      throw new Error("Invalid template file");
    }

    return new JsonTemplateRepository(parsed.templates);
  }

  findAll(): Promise<PartOfSpeech[][]> {
    return Promise.resolve(this.templates.map((template) => [...template]));
  }
}
