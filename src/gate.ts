const CHARACTER_LIMIT = 200;

export function unicodeCharacterCount(text: string): number {
  return [...text].length;
}

export function validatePrediction(text: string): string[] {
  const failures: string[] = [];

  if (text.trim().length === 0) {
    failures.push("the entry is empty or whitespace-only");
  }

  const characters = unicodeCharacterCount(text);
  if (characters > CHARACTER_LIMIT) {
    failures.push(`the entry is ${characters} characters; the gate allows at most ${CHARACTER_LIMIT}`);
  }

  if (/[\r\n]/u.test(text)) {
    failures.push("the prediction must remain a single line");
  }

  return failures;
}

export function requireValidPrediction(text: string): void {
  const failures = validatePrediction(text);
  if (failures.length > 0) {
    throw new Error(`entry.txt would fail the published gate: ${failures.join("; ")}`);
  }
}
