export function weightedRandom<T extends { weight: number }>(items: T[]): T | undefined {
  for (const item of items) {
    if (!Number.isFinite(item.weight) || item.weight <= 0) {
      throw new Error("Invalid weight");
    }
  }

  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;

  if (!Number.isFinite(totalWeight)) {
    throw new Error("Invalid total weight");
  }

  for (const item of items) {
    random -= item.weight;

    if (random < 0) {
      return item;
    }
  }

  return items[items.length - 1];
}
