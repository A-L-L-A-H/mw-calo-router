/**
 * Regression: the secret scan must never be skipped silently.
 *
 * findGitleaks() used to return whatever `which gitleaks` printed. Under Git
 * Bash that is an MSYS path (/c/Users/...), which Node cannot execute: the
 * scan died with ENOENT, check-secrets exited 2, and the pre-commit hook
 * accepted exit code 2 as a warning. The secret scan therefore ran on
 * nobody's commits while looking like it had passed.
 *
 * The path is now validated by actually running it, and the bare name is the
 * fallback so the process PATH resolves it. A path that cannot run is never
 * returned.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
// @ts-expect-error — .mjs helper has no type declarations; runtime shape is known.
import { findGitleaks } from "../../../scripts/check/check-secrets.mjs";

test("findGitleaks returns a binary that actually runs", () => {
  const found = findGitleaks();
  if (found === null) return; // gitleaks is not installed here; nothing to assert.
  const probe = spawnSync(found, ["version"], { encoding: "utf8", timeout: 5_000 });
  assert.equal(probe.status, 0, `returned path does not execute: ${found}`);
  assert.notEqual(probe.error?.code, "ENOENT");
});

test("findGitleaks never returns an unrunnable MSYS path", () => {
  const found = findGitleaks();
  if (found === null) return;
  // A bare "/c/..." MSYS path is not executable by Node on Windows.
  assert.doesNotMatch(found, /^\/[a-z]\//, `returned an MSYS path: ${found}`);
});
