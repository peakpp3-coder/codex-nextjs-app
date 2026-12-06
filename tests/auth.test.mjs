import assert from "node:assert/strict";
import { test } from "node:test";
import { readCredentials } from "../lib/credentials.ts";
import { hashPassword, verifyPassword } from "../lib/password.ts";

test("normalizes email and preserves spaces in passwords", () => {
  const password = "  my passphrase  ";
  assert.deepEqual(readCredentials("  Member@Example.COM ", password), {
    email: "member@example.com",
    password,
  });
});

test("rejects missing and malformed email addresses", () => {
  for (const email of [null, "", "member", "a@@example.com", "a b@example.com"]) {
    assert.equal(readCredentials(email, "secret"), null);
  }
});

test("accepts 128-character passwords and rejects empty, oversized or non-string values", () => {
  const email = "member@example.com";
  const password = "a".repeat(128);
  assert.deepEqual(readCredentials(email, password), { email, password });
  for (const invalid of ["", password + "a", null, 123]) {
    assert.equal(readCredentials(email, invalid), null);
  }
});

test("verifies the original password and rejects an incorrect password", async () => {
  const password = "example passphrase";
  const hash = await hashPassword(password);
  assert.equal(await verifyPassword(password, hash), true);
  assert.equal(await verifyPassword("different passphrase", hash), false);
});

test("hashing the same password twice produces different stored values", async () => {
  const password = "another example passphrase";
  const first = await hashPassword(password);
  assert.notEqual(first, password);
  assert.notEqual(await hashPassword(password), first);
});
