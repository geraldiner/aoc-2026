export function part1(_input: string): string {
  const counts: Record<string, number> = {};
  const ids = _input.split("\n").map((x) => x.trim());
  ids.forEach((id) => {
    if (!counts[id]) {
      counts[id] = 1;
    } else {
      counts[id] += 1;
    }
  });
  const sortedCounts = Object.entries(counts).sort(
    ([, countA], [, countB]) => countB - countA,
  );
  let product: number = 1;
  for (let i = 0; i < 3; i++) {
    const [id, count] = sortedCounts[i];
    product *= Number(id);
  }
  return String(product);
}

export function part2(_input: string): string {
  const counts: Record<string, number> = {};
  const ids = _input.split("\n").map((x) => x.trim());
  ids.forEach((id) => {
    if (!counts[id]) {
      counts[id] = 1;
    } else {
      counts[id] += 1;
    }
  });
  const sortedCounts = Object.entries(counts).sort(
    ([, countA], [, countB]) => countA - countB,
  );
  let product: number = 1;
  for (let i = 0; i < 3; i++) {
    const [id, count] = sortedCounts[i];
    product *= Number(id);
  }
  return String(product);
}
