import type { Token } from "@/domain/entities/token.js";

export interface Tokenizer {
  tokenize(text: string): Promise<Token[]>;
}