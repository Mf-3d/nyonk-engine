import { describe, expect, it } from "vitest";
import { isTemplateFile } from "./template-file.js";

describe("isTemplateFile()", () => {
  it("Accepts a valid template file", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [
        ["名詞", "助詞", "形容詞", "名詞"],
        ["名詞", "助詞", "動詞"],
      ],
    };

    expect(isTemplateFile(file)).toBe(true);
  });

  it("Rejects an invalid format", () => {
    const file = {
      format: "invalid-format",
      version: 1,
      templates: [["名詞"]],
    };

    expect(isTemplateFile(file)).toBe(false);
  });

  it("Rejects an unsupported version", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 2,
      templates: [["名詞"]],
    };

    expect(isTemplateFile(file)).toBe(false);
  });

  it("Rejects templates when it is not an array", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: {},
    };

    expect(isTemplateFile(file)).toBe(false);
  });

  it("Rejects an empty templates array", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [],
    };

    expect(isTemplateFile(file)).toBe(false);
  });

  it("Rejects a template when it is not an array", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [{}],
    };

    expect(isTemplateFile(file)).toBe(false);
  });

  it("Rejects an empty template", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [[]],
    };

    expect(isTemplateFile(file)).toBe(false);
  });

  it("Rejects an unknown part of speech", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [["猫動詞"]],
    };

    expect(isTemplateFile(file)).toBe(false);
  });

  it("Rejects a non-string part of speech", () => {
    const file = {
      format: "nyonk-engine-templates",
      version: 1,
      templates: [["名詞", 123]],
    };

    expect(isTemplateFile(file)).toBe(false);
  });
});
