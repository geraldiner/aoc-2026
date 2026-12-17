import { readFile } from "node:fs/promises";

const day = process.argv[2];

if (!day || !/^day-\d{2}$/.test(day)) {
  console.error("Usage: npm start -- day-01");
  process.exitCode = 1;
} else {
  const input = await readFile(new URL(`../inputs/${day}.txt`, import.meta.url), "utf8");
  const { solve } = await import(`./days/${day}.js`);
  console.log(solve(input));
}
