# Advent of Code 2026

Solutions are TypeScript modules in `src/days/`; puzzle inputs go in `inputs/`.

## Getting started

1. Copy `src/days/template.ts` to `src/days/day-01.ts` and implement its `part1(input)` and `part2(input)` functions.
2. Save your puzzle input as `inputs/day-01.txt`.
3. Choose which part to run directly from TypeScript (Node.js 22.18 or newer):

   ```sh
   npm install
   npm start -- day-01 1
   npm start -- day-01 2
   ```

Add `example` to use an `inputs/day-01-example.txt` file instead. Use the same `day-NN` names for each solution module and input file. `npm run build` remains available when you want to compile the project; it's not needed before running a solution.
