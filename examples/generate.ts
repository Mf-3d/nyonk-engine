import {
  GenerateTextUseCase,
  JsonDictionaryRepository,
  JsonTemplateRepository,
  KuromojiTokenizer,
  LearnTextUseCase,
  TextGenerator,
} from "nyonk-engine";

// Repositories
const templateRepository = await JsonTemplateRepository.create("./data/templates.json");

const dictionaryRepository = await JsonDictionaryRepository.create("./data/dictionary.json");

// Tokenizer
const tokenizer = await KuromojiTokenizer.create();

// Learn
const learnTextUseCase = new LearnTextUseCase(tokenizer, dictionaryRepository);

const sampleTexts = [
  "猫が眠る。",
  "犬が走る。",
  "鳥が歌う。",
  "魚が泳ぐ。",
  "猫は動物だ。",
  "犬は元気だ。",
  "猫はかわいい。",
];

await learnTextUseCase.execute(sampleTexts.join("\n"));

// Generate
const textGenerator = new TextGenerator();

const generateTextUseCase = new GenerateTextUseCase(
  templateRepository,
  dictionaryRepository,
  textGenerator
);

for (let i = 0; i < 10; i++) {
  const text = await generateTextUseCase.execute();
  console.log(text);
}
