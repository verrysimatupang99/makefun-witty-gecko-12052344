import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { prediction } from "../src/prediction.ts";
import { unicodeCharacterCount, validatePrediction } from "../src/gate.ts";
import { writePrediction } from "../src/output.ts";

test("the prediction passes the published gate", () => {
  assert.deepEqual(validatePrediction(prediction), []);
});

test("the prediction names a precise end date and a causal joke", () => {
  assert.match(prediction, /Friday, April 13, 2029/u);
  assert.match(prediction, /Apophis misses Earth by 31,600 km/u);
  assert.match(prediction, /sigh of relief blows Earth into the Sun/u);
  assert.match(prediction, /claims the gravity assist/u);
});

test("the prediction is compact ASCII within the 200-character cap", () => {
  const characters = unicodeCharacterCount(prediction);
  assert.ok(characters <= 200, `expected at most 200 characters, got ${characters}`);
  assert.equal(Buffer.byteLength(prediction, "utf8"), prediction.length);
  assert.doesNotMatch(prediction, /[\r\n]/u);
});

test("the stated weekday is correct and the setup precedes the punchline", () => {
  const date = new Date(Date.UTC(2029, 3, 13));
  assert.equal(date.getUTCDay(), 5, "April 13, 2029 must really be a Friday");
  assert.ok(
    prediction.indexOf("sigh of relief blows Earth into the Sun") < prediction.indexOf("gravity assist"),
    "the absurd cause should be established before the assist punchline lands",
  );
});

test("the writer creates only entry.txt in an existing output directory", () => {
  const directory = mkdtempSync(join(tmpdir(), "doomsday-output-"));
  try {
    const destination = writePrediction(directory, prediction);
    assert.equal(destination, join(directory, "entry.txt"));
    assert.equal(readFileSync(destination, "utf8"), prediction);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
