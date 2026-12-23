/** Run after a full PDF build, before changing any public files. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import type { Catalog } from "./catalog.ts";

const catalog: Catalog = JSON.parse(readFileSync("dist/catalog.json", "utf8"));
const publication: { pdfs: string[] } = JSON.parse(readFileSync("publication.json", "utf8"));
const entries = catalog.books.flatMap((book) => [book, ...(book.volumes ?? [])]);

test("every published identifier maps to one book or volume", () => {
  const names = new Set(entries.map(({ name }) => name));
  assert.equal(names.size, entries.length);
  assert.equal(new Set(publication.pdfs).size, publication.pdfs.length);
  for (const name of publication.pdfs) assert.ok(names.has(name), name);
});

function pageSize(file: string) {
  const info = execFileSync("pdfinfo", [`dist/${file}`], {
    encoding: "utf8",
    env: { ...process.env, LC_ALL: "C" },
  });
  const match = /^Page size:\s+([\d.]+) x ([\d.]+) pts/m.exec(info);
  assert.ok(match, file);
  return match.slice(1).map((n) => Math.round(Number(n)));
}

for (const { name, pdfs } of entries) {
  test(`${name}: default, print and legacy download`, () => {
    assert.equal(pdfs.screen, `${name}.pdf`);
    assert.equal(pdfs.print, `${name}-print.pdf`);
    assert.deepEqual(pageSize(pdfs.screen), [432, 612]);
    assert.deepEqual(pageSize(pdfs.print), [612, 792]);
    assert.ok(readFileSync(`dist/${name}-screen.pdf`).equals(readFileSync(`dist/${pdfs.screen}`)));
  });
}
