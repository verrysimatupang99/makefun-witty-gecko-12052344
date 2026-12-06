import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { requireValidPrediction } from "./gate.ts";

export function outputDirectory(env: Record<string, string | undefined>): string {
  return env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function writePrediction(directory: string, text: string): string {
  requireValidPrediction(text);
  mkdirSync(directory, { recursive: true });

  const destination = join(directory, "entry.txt");
  writeFileSync(destination, text, "utf8");
  return destination;
}
