import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";

test("the migrated User table rejects duplicate email addresses", (t) => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());

  const migrations = new URL("../prisma/migrations/", import.meta.url);
  const directories = readdirSync(migrations, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  for (const directory of directories) {
    db.exec(readFileSync(new URL(directory + "/migration.sql", migrations), "utf8"));
  }

  const insert = db.prepare('INSERT INTO "User" (id, email, passwordHash) VALUES (?, ?, ?)');
  insert.run("first", "member@example.com", "test-hash");
  assert.throws(
    () => insert.run("second", "member@example.com", "test-hash"),
    /UNIQUE constraint failed: User\.email/,
  );
  insert.run("third", "other@example.com", "test-hash");
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM "User"').get().total, 2);
});
