import { describe, expect, it } from "vitest";

import { InMemoryDictionaryRepository } from "./in-memory-dictionary-repository";
import { DictionaryEntry } from "../../domain/entities/dictionary-entry";
import { PartOfSpeech } from "../../domain/entities/token";

describe("InMemoryDictionaryRepository", () => {
  it("Adds a new entry", async () => {
    const repository = new InMemoryDictionaryRepository();

    await repository.add({
      surface: "良い",
      partOfSpeech: "形容詞",
      details: {
        pos1: "形容詞",
        pos2: "自立",
        pos3: "*",
        pos4: "*",
        conjugatedType: "形容詞・アウオ段",
        conjugatedForm: "基本形",
        baseForm: "良い",
        reading: "ヨイ",
        pronunciation: "ヨイ",
      },
      weight: 1,
    });

    await expect(repository.find("良い", "形容詞")).resolves.toMatchObject({
      surface: "良い",
      partOfSpeech: "形容詞",
      weight: 1,
    });
  });

  it("Increases weight when adding a duplicate entry", async () => {
    const repository = new InMemoryDictionaryRepository();

    const entry: DictionaryEntry = {
      surface: "良い",
      partOfSpeech: "形容詞",
      details: {
        pos1: "形容詞",
        pos2: "自立",
        pos3: "*",
        pos4: "*",
        conjugatedType: "形容詞・アウオ段",
        conjugatedForm: "基本形",
        baseForm: "良い",
        reading: "ヨイ",
        pronunciation: "ヨイ",
      },
      weight: 1,
    };

    await repository.add(entry);
    await repository.add(entry);

    await expect(repository.find("良い", "形容詞")).resolves.toMatchObject({
      weight: 2,
    });
  });

  it("Treats entries with different parts of speech as separate entries", async () => {
    const repository = new InMemoryDictionaryRepository();

    const createEntry = (partOfSpeech: PartOfSpeech): DictionaryEntry => ({
      surface: "好き",
      partOfSpeech,
      details: {
        pos1: "名詞",
        pos2: "*",
        pos3: "*",
        pos4: "*",
        conjugatedType: "*",
        conjugatedForm: "*",
        baseForm: "好き",
        reading: "スキ",
        pronunciation: "スキ",
      },
      weight: 1,
    });

    await repository.add(createEntry("名詞"));
    await repository.add(createEntry("形容動詞"));

    const entries = await repository.findAll();

    expect(entries).toHaveLength(2);
    expect(await repository.find("好き", "名詞")).toMatchObject({
      weight: 1,
    });
    expect(await repository.find("好き", "形容動詞")).toMatchObject({
      weight: 1,
    });
  });

  it("should add multiple entries and aggregate duplicates", async () => {
    const repository = new InMemoryDictionaryRepository();

    const cat: DictionaryEntry = {
      surface: "猫",
      partOfSpeech: "名詞",
      details: {
        pos1: "名詞",
        pos2: "一般",
        pos3: "*",
        pos4: "*",
        conjugatedType: "*",
        conjugatedForm: "*",
        baseForm: "猫",
        reading: "ネコ",
        pronunciation: "ネコ",
      },
      weight: 1,
    };

    const dog: DictionaryEntry = {
      ...cat,
      surface: "犬",
      details: {
        ...cat.details,
        baseForm: "犬",
        reading: "イヌ",
        pronunciation: "イヌ",
      },
    };

    await repository.add({ ...cat, weight: 3 });
    await repository.addMany([cat, dog, cat]);

    await expect(repository.find("猫", "名詞")).resolves.toMatchObject({
      weight: 5,
    });

    await expect(repository.find("犬", "名詞")).resolves.toMatchObject({
      weight: 1,
    });
  });

  it("Returns undefined when an entry does not exist", async () => {
    const repository = new InMemoryDictionaryRepository();

    await expect(repository.find("存在しない単語", "名詞")).resolves.toBeUndefined();
  });

  it("Returns all entries", async () => {
    const repository = new InMemoryDictionaryRepository();

    const cat: DictionaryEntry = {
      surface: "猫",
      partOfSpeech: "名詞",
      details: {
        pos1: "名詞",
        pos2: "一般",
        pos3: "*",
        pos4: "*",
        conjugatedType: "*",
        conjugatedForm: "*",
        baseForm: "猫",
        reading: "ネコ",
        pronunciation: "ネコ",
      },
      weight: 1,
    };

    const dog: DictionaryEntry = {
      ...cat,
      surface: "犬",
      details: {
        ...cat.details,
        baseForm: "犬",
        reading: "イヌ",
        pronunciation: "イヌ",
      },
    };

    await repository.addMany([cat, dog]);

    await expect(repository.findAll()).resolves.toHaveLength(2);
    await expect(repository.findAll()).resolves.toEqual([cat, dog]);
  });

  it("Should not modify internal data when changing a found entry", async () => {
    const repository = new InMemoryDictionaryRepository();

    await repository.add({
      surface: "猫",
      partOfSpeech: "名詞",
      details: {
        pos1: "名詞",
        pos2: "一般",
        pos3: "*",
        pos4: "*",
        conjugatedType: "*",
        conjugatedForm: "*",
        baseForm: "猫",
        reading: "ネコ",
        pronunciation: "ネコ",
      },
      weight: 1,
    });

    const entry = await repository.find("猫", "名詞");

    if (!entry) {
      throw new Error("Entry not found");
    }

    entry.surface = "犬";
    entry.details.baseForm = "犬";
    entry.weight = 100;

    await expect(repository.find("猫", "名詞")).resolves.toMatchObject({
      surface: "猫",
      details: {
        baseForm: "猫",
      },
      weight: 1,
    });
  });

  it("Should not modify internal data when changing all entries", async () => {
    const repository = new InMemoryDictionaryRepository();

    await repository.add({
      surface: "猫",
      partOfSpeech: "名詞",
      details: {
        pos1: "名詞",
        pos2: "一般",
        pos3: "*",
        pos4: "*",
        conjugatedType: "*",
        conjugatedForm: "*",
        baseForm: "猫",
        reading: "ネコ",
        pronunciation: "ネコ",
      },
      weight: 1,
    });

    const entries = await repository.findAll();

    entries[0].surface = "犬";
    entries[0].details.baseForm = "犬";
    entries[0].weight = 100;

    await expect(repository.find("猫", "名詞")).resolves.toMatchObject({
      surface: "猫",
      details: {
        baseForm: "猫",
      },
      weight: 1,
    });
  });
});
