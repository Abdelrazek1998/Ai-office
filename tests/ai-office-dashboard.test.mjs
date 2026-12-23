import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../docs/app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../docs/styles.css", import.meta.url), "utf8");

test("dashboard JavaScript parses as a complete script", () => {
  assert.doesNotThrow(() => new vm.Script(js, { filename: "docs/app.js" }));
});

test("HTML IDs are unique", () => {
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, "duplicate id attribute found");
});

test("every direct JavaScript ID lookup exists in the dashboard HTML", () => {
  const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]));
  const lookups = [...js.matchAll(/\$\(["']([^"']+)["']\)/g)].map((m) => m[1]);
  const missing = [...new Set(lookups)].filter((id) => !ids.has(id));
  assert.deepEqual(missing, [], "missing HTML IDs: " + missing.join(", "));
});

test("all six local collections are declared and included in backup export", () => {
  const expected = ["tasks", "projects", "capas", "docs", "audit", "decisions"];
  for (const name of expected) {
    assert.ok(js.includes(name + ':"office_ai_'), "missing local key: " + name);
  }
  assert.match(js, /schema_version:\s*1/);
  assert.match(js, /Object\.entries\(KEYS\)/);
  assert.match(js, /Array\.isArray\(parsed\)/);
});

test("backup export aborts on malformed or non-array local data", () => {
  assert.match(js, /تعذر إنشاء النسخة الاحتياطية بأمان/);
  assert.match(js, /لم يتم تنزيل ملف ناقص/);
  assert.match(js, /Array\.isArray\(parsed\)/);
});

test("decision routing preserves delegated risk boundaries", () => {
  assert.match(js, /startsWith\("مرتفع"\)\s*\?\s*"موقوف — تصعيد لصاحب المكتب"/);
  assert.match(js, /startsWith\("متوسط"\)\s*\?\s*"ساري — متابعة GM-01"/);
  assert.match(js, /authority:"PD-2026-12-23-01"/);
  assert.match(js, /owner:"ES-01"/);
});

test("user-provided text is HTML-escaped before insertion", () => {
  assert.match(js, /const esc=s=>String/);
  assert.match(js, /replace\(\/\[&<>"'\]\/g/);
});

test("responsive and reduced-motion safeguards exist", () => {
  assert.match(css, /@media\s*\(max-width:\s*700px\)/);
  assert.match(css, /@media\s*\(max-width:\s*390px\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /:focus-visible/);
});

test("root dashboard does not introduce network or dynamic-code APIs", () => {
  assert.doesNotMatch(js, /\b(fetch|XMLHttpRequest|WebSocket|eval)\s*\(/);
  assert.doesNotMatch(js, /\bnew\s+Function\s*\(/);
});

test("task editor updates all task planning fields with input validation", () => {
  assert.match(js, /const owners=\[.*?\]/);
  assert.match(js, /t\.owner=owners\[ownerIndex\]/);
  assert.match(js, /t\.projectId=projectChoice\.trim\(\)==="0"\?null:projects\[projectIndex\]\.id/);
  assert.match(js, /t\.priority=priorities\[priorityIndex\]/);
  assert.match(js, /t\.dueDate=dueDate\.trim\(\)\|\|null/);
  assert.match(js, /t\.notes=notes\.trim\(\)/);
  assert.match(js, /صيغة التاريخ غير صحيحة/);
});

test("project deletion is blocked while tasks remain linked", () => {
  assert.match(js, /const linked=safeRead\(KEYS\.tasks\)\.filter\(t=>t\.projectId===p\.id\)/);
  assert.match(js, /لا يمكن حذف المشروع الآن/);
});
