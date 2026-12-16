import type { PartOfSpeech } from "@/domain/entities/token.js";

const PARTS_OF_SPEECH: PartOfSpeech[] = [
  "名詞",
  "動詞",
  "形容詞",
  "形容動詞",
  "助動詞",
  "助詞",
  "副詞",
  "連体詞",
  "接続詞",
  "感動詞",
  "記号",
  "その他",
];

export function isPartOfSpeech(value: unknown): value is PartOfSpeech {
  return typeof value === "string" && PARTS_OF_SPEECH.includes(value as PartOfSpeech);
}
