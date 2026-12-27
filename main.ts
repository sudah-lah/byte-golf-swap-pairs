import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + name, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync(outputDirectory + "/" + name.replace(".in", ".out"), swapped);
