export type PartOfSpeech =
  | "名詞"
  | "動詞"
  | "形容詞"
  | "形容動詞"
  | "助動詞"
  | "助詞"
  | "副詞"
  | "連体詞"
  | "接続詞"
  | "感動詞"
  | "記号"
  | "その他";

export interface Token {
  surface: string;
  partOfSpeech: PartOfSpeech;

  details: {
    pos1: string;
    pos2: string;
    pos3: string;
    pos4: string;
    conjugatedType: string;
    conjugatedForm: string;
    baseForm: string;
    reading: string | undefined;
    pronunciation: string | undefined;
  };
}
