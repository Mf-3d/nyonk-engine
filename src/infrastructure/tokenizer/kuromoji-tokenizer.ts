import kuromoji from "kuromoji";

import type { Tokenizer } from "@/application/interfaces/tokenizer.js";
import type { Token, PartOfSpeech } from "@/domain/entities/token.js";

export class KuromojiTokenizer implements Tokenizer {
  private constructor(
    private readonly tokenizer: kuromoji.Tokenizer<kuromoji.IpadicFeatures>,
  ) {}

  static async create(): Promise<KuromojiTokenizer> {
    const tokenizer = await new Promise<kuromoji.Tokenizer<kuromoji.IpadicFeatures>>(
      (resolve, reject) => {
        kuromoji.builder({ dicPath: "node_modules/kuromoji/dict" }).build((error, tokenizer) => {
          if (error) {
            reject(error);
            return;
          }

          resolve(tokenizer);
        });
      },
    );

    return new KuromojiTokenizer(tokenizer);
  }

  tokenize(text: string): Promise<Token[]> {
    const tokens = this.tokenizer.tokenize(text);

    return Promise.resolve(
      tokens.map((token) => ({
        surface: token.surface_form,
        partOfSpeech: this.mapPartOfSpeech(token.pos),
        details: {
          pos1: token.pos,
          pos2: token.pos_detail_1,
          pos3: token.pos_detail_2,
          pos4: token.pos_detail_3,
          conjugatedType: token.conjugated_type,
          conjugatedForm: token.conjugated_form,
          baseForm: token.basic_form,
          reading: token.reading,
          pronunciation: token.pronunciation,
        },
      })),
    );
  }

  private mapPartOfSpeech(pos: string): PartOfSpeech {
    const mapping: Record<string, PartOfSpeech> = {
      名詞: "名詞",
      動詞: "動詞",
      形容詞: "形容詞",
      形容動詞: "形容動詞",
      助動詞: "助動詞",
      助詞: "助詞",
      副詞: "副詞",
      連体詞: "連体詞",
      接続詞: "接続詞",
      感動詞: "感動詞",
      記号: "記号",
    };

    return mapping[pos] ?? "その他";
  }
}