import type { PartOfSpeech } from "@/domain/entities/token.js";
import { isPartOfSpeech } from "@/domain/services/is-part-of-speech.js";

export interface TemplateFile {
  format: "nyonk-engine-templates";
  version: 1;
  templates: PartOfSpeech[][];
}

export function isTemplateFile(value: unknown): value is TemplateFile {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (!("format" in value) || value.format !== "nyonk-engine-templates") {
    return false;
  }

  if (!("version" in value) || value.version !== 1) {
    return false;
  }

  if (!("templates" in value) || !Array.isArray(value.templates)) {
    return false;
  }

  if (value.templates.length === 0) {
    return false;
  }

  return value.templates.every(
    (template) => Array.isArray(template) && template.length > 0 && template.every(isPartOfSpeech)
  );
}
