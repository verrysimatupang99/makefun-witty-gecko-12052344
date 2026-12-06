import { prediction } from "./prediction.ts";
import { outputDirectory, writePrediction } from "./output.ts";

export function run(env: Record<string, string | undefined>): void {
  writePrediction(outputDirectory(env), prediction);
}
