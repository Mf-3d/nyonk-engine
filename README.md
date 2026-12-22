# 🐈 Nyonk-engine

> [!NOTE]
> 紹介されている要素は最終リリース前に変更される可能性があります。

![Logo of Nyonk-engine with text](.github/assets/image/logo-with-text.png)

日本語の形態素解析を利用した、実験的なテキスト生成エンジンです。

Nyonk-engineは、文章から単語を学習し、品詞テンプレートと単語の出現頻度をもとに新しい文章を生成します。

## ✨ 特徴

- **日本語の形態素解析** — Kuromojiを利用した文章の解析
- **単語の学習** — 文章から単語と品詞情報を抽出して辞書に登録
- **出現頻度を考慮した生成** — 単語の学習頻度に応じた重み付きランダム選択
- **テンプレート方式** — 品詞の並びを利用した文章生成
- **JSONによるデータ保存** — 学習辞書と生成テンプレートをJSON形式で管理
- **プラットフォーム非依存** — Discordなどの特定のプラットフォームに依存しない設計

## 仕組み

Nyonk-Engineは、大きく分けて学習と生成の2つの処理を行います。

### 学習

入力された文章を形態素解析し、単語・品詞・詳細情報を辞書に登録します。

同じ単語が再び登場した場合は、出現頻度を加算します。

### 文章生成

登録された品詞テンプレートからランダムに1つを選択し、それぞれの品詞に対応する辞書エントリーから単語を選びます。

単語の選択には、学習時の出現頻度を利用します。

## インストール

現在、パッケージの公開方法は検討中です。

## 基本的な使い方

```ts
import {
  GenerateTextUseCase,
  JsonDictionaryRepository,
  JsonTemplateRepository,
  KuromojiTokenizer,
  LearnTextUseCase,
  TextGenerator,
} from "nyonk-engine";

// Repositories
const templateRepository = await JsonTemplateRepository.create(
  "./data/templates.json",
);

const dictionaryRepository = await JsonDictionaryRepository.create(
  "./data/dictionary.json",
);

// Tokenizer
const tokenizer = await KuromojiTokenizer.create();

// Learn
const learnTextUseCase = new LearnTextUseCase(
  tokenizer,
  dictionaryRepository,
);

await learnTextUseCase.execute("猫が眠る。犬が走る。");

// Generate
const textGenerator = new TextGenerator();

const generateTextUseCase = new GenerateTextUseCase(
  templateRepository,
  dictionaryRepository,
  textGenerator,
);

const text = await generateTextUseCase.execute();

console.log(text);
```

## データ形式

Nyonk-Engineでは、辞書とテンプレートをJSONファイルで管理します。

### Dictionary

辞書ファイルは `nyonk-engine-dictionary` 形式です。

```json
{
  "format": "nyonk-engine-dictionary",
  "version": 1,
  "entries": [
    {
      "surface": "猫",
      "partOfSpeech": "名詞",
      "details": {
        "pos1": "名詞",
        "pos2": "一般",
        "pos3": "*",
        "pos4": "*",
        "conjugatedType": "*",
        "conjugatedForm": "*",
        "baseForm": "猫",
        "reading": "ネコ",
        "pronunciation": "ネコ"
      },
      "weight": 1
    }
  ]
}
```

### Templates

テンプレートファイルは `nyonk-engine-templates` 形式です。

```json
{
  "format": "nyonk-engine-templates",
  "version": 1,
  "templates": [
    ["名詞", "助詞", "動詞"],
    ["名詞", "助詞", "名詞"]
  ]
}
```

## ℹ️ 関連

- [**thonk-kun**](https://github.com/thinking-grp/thonk-kun)
