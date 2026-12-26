import { charms } from "./charms.ts";
import months from "./lunar-months.json" with { type: "json" };
import {
  people,
  wishes,
  readings,
  outfits,
  dailyExamples,
  monthlyExamples,
} from "./texts.ts";

const mod = (x: number, n: number) => ((x % n) + n) % n;
const starts = [22, 24, 26, 1, 3, 5, 8, 11, 13, 15, 18, 20];
const years = [
  19, 20, 21, 22, 23, 24, 25, 26, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 18,
];

export type Lunar = {
  lunarYear: number;
  month: number;
  day: number;
  isLeapMonth: boolean;
};
export function host({ month, day }: Pick<Lunar, "month" | "day">) {
  if (
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12 ||
    !Number.isInteger(day) ||
    day < 1 ||
    day > 30
  )
    throw new RangeError("旧暦の月日が正しくありません。");
  return mod(starts[month - 1] + day - 1, 27);
}
export function yearHost(year: number) {
  if (!Number.isInteger(year))
    throw new RangeError("旧暦年が正しくありません。");
  return years[mod(year - 2011, 28)];
}
// Civil dates are labels. No local timezone or DST offsets enter the day count.
export function ordinal(date: string) {
  const time = Date.parse(date + "T00:00:00Z");
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(time) ||
    new Date(time).toISOString().slice(0, 10) !== date
  )
    throw new RangeError("実在する日付を指定してください。");
  return time / 86400000;
}
const iso = (n: number) => new Date(n * 86400000).toISOString().slice(0, 10);

export const range = { from: "1900-01-01", to: "2100-12-31" };
const table = (months as [string, number, number, number][]).map(
  ([start, lunarYear, month, leap]) => ({
    start: ordinal(start),
    lunarYear,
    month,
    isLeapMonth: leap === 1,
  }),
);
export function lookup(date: string) {
  const L = ordinal(date);
  if (date < range.from || date > range.to)
    throw new RangeError("対応している日付は1900年から2100年までです。");
  const i = table.findLastIndex((x) => x.start <= L);
  const { start, ...lunar } = table[i];
  return {
    ...lunar,
    day: L - start + 1,
    start: iso(start),
    end: iso(table[i + 1].start - 1),
  };
}

const meanings = [
  "自分の声に戻る",
  "いまの魅力を見せる",
  "手元の量を減らす",
  "足場を確かめる",
  "一歩だけ試す",
  "一つ仕上げる",
  "いまの枠を外す",
  "仲間と交わす",
  "そばにいる人に返す",
  "繰り返しに気づく",
  "昔の種を咲かせる",
  "疲れの癖をほどく",
  "原点に帰る",
  "再挑戦の条件を変える",
  "やり残しを結ぶ",
  "古い役目を解く",
  "縁をつなぎ直す",
  "受け取ったものを辿る",
  "可能性を育てる",
  "芽を見つける",
  "先の余白を守る",
  "土台を用意する",
  "未知に触れる",
  "完成の姿を描く",
  "未来図を描き直す",
  "仲間の入口をつくる",
  "関係を育てる",
];
export function position(d: number) {
  if (!Number.isInteger(d) || d < 0 || d > 26)
    throw new RangeError("距離が範囲外です。");
  return {
    d,
    theme: "命栄衰安危成壊友親業栄衰安危成壊友親胎栄衰安危成壊友親"[d],
    period: ["現在", "過去", "未来"][Math.floor(d / 9)],
    meaning: meanings[d],
  };
}
const motives: Record<string, string> = {
  新月: "潜在能力",
  三日月: "発見",
  上弦: "突破",
  十三夜: "洗練",
  満月: "充足",
  十六夜: "慈愛",
  更待月: "余韻",
  下弦: "選別",
  有明月: "想像力",
};
export function calculate(S: number, t: Lunar) {
  if (!Number.isInteger(S) || !charms[S])
    throw new RangeError("本命を選んでください。");
  const Y = yearHost(t.lunarYear),
    T = host(t),
    M = starts[t.month - 1];
  const Dm = mod(M - S, 27),
    Dd = mod(T - S, 27);
  return {
    S,
    Y,
    M,
    T,
    Dm,
    Dd,
    monthly: position(Dm),
    daily: position(Dd),
    hidden: t.isLeapMonth,
  };
}
export function read(S: number, date: string) {
  const lunar = lookup(date),
    c = calculate(S, lunar);
  const moon = charms[c.T].moon;
  const sets = outfits[moon];
  const [main, sub, accent, item, phrase] =
    sets[mod(ordinal(date) + S, sets.length)];
  const [, , habit, heart] = people[S];
  const wish = wishes[charms[S].moon];
  const [dayPull, dayTurn, dayMagic] = readings[c.Dd];
  const [monthPull, monthTurn, , monthMagic] = readings[c.Dm];
  const dailyText = dailyExamples[S + "/" + c.Dd] ?? [
    habit + wish,
    `${heart}。けれど、${dayPull}。${dayTurn}`,
    dayMagic,
  ];
  const monthlyText = monthlyExamples[S + "/" + c.Dm] ?? [
    `${people[c.Y][4]}が増える年。${habit}${wish}`,
    `${heart}。けれど、${monthPull}。${monthTurn}`,
    (c.hidden
      ? "隠された月は、振り返りの時間。新しく始めるより、眠っていたものを仕上げ直すつもりで。"
      : "") + monthMagic,
  ];
  return {
    ...c,
    lunar,
    motive: motives[charms[S].moon],
    moon,
    dailyText,
    monthlyText,
    outfit: { main, sub, accent, item, phrase },
  };
}
