// 日本標準時の朔と中気から旧暦の月初を作る（定朔・定気、冬至を含む月を11月とする）。
// 2033年は閏11月になる。出力: [月初の新暦日, 旧暦年, 月, 閏月(0/1)]
import { writeFileSync } from "node:fs";
import { SearchMoonPhase, SearchSunLongitude } from "astronomy-engine";

const jst = (t) => Math.floor((t.date.getTime() + 9 * 3600e3) / 86400e3);
const from = new Date("1898-10-01T00:00:00Z");
const until = new Date("2102-03-01T00:00:00Z");

const starts = [];
for (let d = from; d < until; ) {
  const t = SearchMoonPhase(0, d, 40);
  starts.push(jst(t));
  d = new Date(t.date.getTime() + 86400e3);
}
const terms = []; // [暦日, 月番号]
for (let d = from, lon = 210; d < until; lon = (lon + 30) % 360) {
  const t = SearchSunLongitude(lon, d, 45);
  terms.push([jst(t), ((lon / 30 + 1) % 12) + 1]);
  d = new Date(t.date.getTime() + 86400e3);
}
const months = starts.slice(0, -1).map((start, i) => ({
  start,
  term: terms.find(([x]) => x >= start && x < starts[i + 1])?.[1],
  solstice: terms.some(([x, m]) => m === 11 && x >= start && x < starts[i + 1]),
}));
const elevens = months.flatMap((m, i) => (m.solstice ? [i] : []));
for (let k = 0; k + 1 < elevens.length; k++) {
  const [a, b] = [elevens[k], elevens[k + 1]];
  let n = 11,
    leapLeft = b - a === 13;
  months[a].month = 11;
  for (let i = a + 1; i < b; i++) {
    if (leapLeft && months[i].term === undefined) {
      leapLeft = false;
      months[i].leap = true;
    } else n = (n % 12) + 1;
    months[i].month = n;
  }
}
let year;
const rows = [];
for (const m of months) {
  if (m.month === 1 && !m.leap)
    year = new Date(m.start * 86400e3).getUTCFullYear();
  const date = new Date(m.start * 86400e3).toISOString().slice(0, 10);
  if (year && m.month && date >= "1899-11-01" && date <= "2101-02-28")
    rows.push([date, year, m.month, m.leap ? 1 : 0]);
}
writeFileSync(
  new URL("../src/fortune/lunar-months.json", import.meta.url),
  "[\n" + rows.map((r) => JSON.stringify(r)).join(",\n") + "\n]\n",
);
console.log(rows.length, rows[0], rows.at(-1));
