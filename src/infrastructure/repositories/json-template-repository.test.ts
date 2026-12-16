import { describe, expect, it } from "vitest";
import { JsonTemplateRepository } from "./json-template-repository.js";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";

describe("JsonTemplateDictionary", () => {
  it("Loads templates from a valid JSON file", async () => {
    const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
    const filePath = join(directory, "dictionary.json");

    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [
        ["名詞", "助詞", "形容詞", "名詞"],
        ["名詞", "助詞", "動詞"],
      ],
    };

    try {
      await writeFile(filePath, JSON.stringify(file), "utf-8");

      const repository = await JsonTemplateRepository.create(filePath);

      await expect(repository.findAll()).resolves.toEqual(file.templates);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  it("Rejects an invalid JSON", async () => {
    const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
    const filePath = join(directory, "dictionary.json");

    try {
      await writeFile(filePath, "{ invalid json }", "utf-8");

      await expect(JsonTemplateRepository.create(filePath)).rejects.toThrow();
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  it("Rejects an invalid template file", async () => {
    const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
    const filePath = join(directory, "dictionary.json");

    const file = {
      format: "invalid-format",
      version: 1,
      templates: [["名詞"]],
    };

    try {
      await writeFile(filePath, JSON.stringify(file), "utf-8");

      await expect(JsonTemplateRepository.create(filePath)).rejects.toThrow(
        "Invalid template file"
      );
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  it("Rejects when the template file does not exist", async () => {
    await expect(JsonTemplateRepository.create("")).rejects.toThrow();
  });

  it("Returns copies of templates", async () => {
    const directory = await mkdtemp(join(tmpdir(), "nyonk-engine-"));
    const filePath = join(directory, "dictionary.json");

    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [
        ["名詞", "助詞", "形容詞", "名詞"],
        ["名詞", "助詞", "動詞"],
      ],
    };

    try {
      await writeFile(filePath, JSON.stringify(file), "utf-8");

      const repository = await JsonTemplateRepository.create(filePath);

      const templates = await repository.findAll();
      templates[0]!.push("動詞");

      await expect(repository.findAll()).resolves.toEqual(file.templates);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});
