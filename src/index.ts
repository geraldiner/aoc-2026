import { readFile } from "node:fs/promises";

const day = process.argv[2];
const part = process.argv[3];
const useExample = Boolean(process.argv[4]) || false;

if (!day || !/^day-\d{2}$/.test(day) || (part !== "1" && part !== "2")) {
  console.error("Usage: npm start -- day-01 <1|2> [example]");
  process.exitCode = 1;
} else {
  const inputFileName = `../inputs/${day}${useExample ? "-example" : ""}.txt`;
  const input = await readFile(new URL(inputFileName, import.meta.url), "utf8");
  const extension = import.meta.url.endsWith(".ts") ? "ts" : "js";
  const solution = await import(`./days/${day}.${extension}`);
  console.log(part === "1" ? solution.part1(input) : solution.part2(input));
}
