import { test } from "node:test";
import assert from "node:assert/strict";
import { charms } from "../src/fortune/charms.ts";
import {
  host,
  lookup,
  read,
  yearHost,
  ordinal,
  calculate,
  position,
} from "../src/fortune/engine.ts";
const cases = [
  ["01-01", 11, 24, 7, 18, 14, 16, 12],
  ["02-06", 12, 30, 7, 20, 22, 18, 20],
  ["02-07", 1, 1, 8, 22, 22, 20, 20],
  ["07-04", 6, 1, 8, 5, 5, 3, 3],
  ["07-05", 6, 2, 8, 5, 6, 3, 4],
  ["07-31", 6, 28, 8, 5, 5, 3, 3],
  ["08-01", 6, 29, 8, 5, 6, 3, 4],
  ["08-02", 7, 1, 8, 8, 8, 6, 6],
  ["09-30", 9, 1, 8, 13, 13, 11, 11],
  ["12-31", 12, 4, 8, 20, 23, 18, 21],
];
for (const [date, ...expected] of cases)
  test("p.11 鍵 2027-" + date, () => {
    const { lunar, Y, M, T, Dm, Dd } = read(2, "2027-" + date);
    assert.deepEqual([lunar.month, lunar.day, Y, M, T, Dm, Dd], expected);
  });
test("p.10 本命・象徴の月・装い・月運の期間", () => {
  const S = host({ month: 4, day: 2 });
  const r = read(S, "2027-07-05");
  assert.deepEqual(
    [
      S,
      charms[S].no,
      charms[S].moon,
      r.monthly.theme,
      r.daily.theme,
      r.moon,
      r.item,
      r.lunar.start,
      r.lunar.end,
    ],
    [2, "10", "新月", "安", "危", "上弦", "ベルト", "2027-07-04", "2027-08-01"],
  );
  assert.deepEqual(r, read(S, "2027-07-05"));
});
test("p.11 補足・閏月・斗宿の連続", () => {
  const id = host({ month: 8, day: 15 });
  assert.deepEqual([id, charms[id].host, charms[id].no], [25, "婁宿", "24"]);
  for (const isLeapMonth of [true, false]) {
    const r = calculate(2, { lunarYear: 2027, month: 6, day: 1, isLeapMonth });
    assert.deepEqual([r.T, r.M, r.hidden], [5, 5, isLeapMonth]);
  }
  assert.deepEqual([2009, 2010, 2011].map(yearHost), [18, 18, 19]);
});
test("暦日と対応範囲", () => {
  assert.equal(ordinal("1970-01-01"), 0);
  assert.throws(() => lookup("2027-02-29"), /実在/);
  assert.throws(() => lookup("2024-02-29"), /範囲外/);
  assert.throws(() => lookup("2026-12-08"), /範囲外/);
  assert.throws(() => lookup("2028-01-27"), /範囲外/);
  assert.equal(lookup("2028-01-26").day, 30);
});
test("27宿・九つの月・11テーマ・2027年全日", () => {
  assert.equal(new Set(charms.map((c) => c.no)).size, 27);
  assert.equal(new Set(charms.map((c) => c.moon)).size, 9);
  assert.equal(new Set(charms.map((c) => position(c.id).theme)).size, 11);
  for (const [S, c] of charms.entries()) {
    assert.equal(S, c.id);
    const distances = new Set();
    for (let n = 1; n <= 365; n++) {
      const date = new Date(Date.UTC(2027, 0, n)).toISOString().slice(0, 10);
      const r = read(S, date);
      assert.ok(r.item && r.daily.action && r.monthly.action);
      if (r.lunar.day === 1) assert.equal(r.Dm, r.Dd);
      distances.add(r.Dd);
    }
    assert.equal(distances.size, 27);
  }
});
