import { charms } from "./charms.ts";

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
// p.12: consecutive lunar month starts, with an exclusive upper bound.
const bounds = [
  "2026-12-09",
  "2027-01-08",
  "2027-02-07",
  "2027-03-08",
  "2027-04-07",
  "2027-05-06",
  "2027-06-05",
  "2027-07-04",
  "2027-08-02",
  "2027-09-01",
  "2027-09-30",
  "2027-10-29",
  "2027-11-28",
  "2027-12-28",
  "2028-01-27",
].map(ordinal);
export function lookup(date: string) {
  const L = ordinal(date);
  const i = bounds.findIndex((x) => x > L) - 1;
  if (i < 0) throw new RangeError("試作用の暦の範囲外です。");
  return {
    lunarYear: i < 2 ? 2026 : 2027,
    month: mod(i - 2, 12) + 1,
    day: L - bounds[i] + 1,
    isLeapMonth: false,
    start: iso(bounds[i]),
    end: iso(bounds[i + 1] - 1),
  };
}
const actions = [
  "好きなものを三つ書いて、今いちばん気になるものに丸を。",
  "気に入っている一枚を、誰かに見せてみて。",
  "机の上から使わない道具を一つしまって。",
  "落ち着いて作業できる場所を一つ整えて。",
  "気になる一角だけを切り取って、信頼する一人に見せてみて。",
  "小さな作品に名前をつけて仕上げて。",
  "いつもの手順を一つ省いて試してみて。",
  "友人と最近の発見を一つずつ交換して。",
  "身近な人に短いお礼の手紙を。",
  "手帳をめくって、何度も書いた言葉を探して。",
  "昔のスケッチに一色だけ足してみて。",
  "疲れを感じた場面を書き出し、休む合図を決めて。",
  "好きになるきっかけをくれた一作に触れて。",
  "前に諦めたことを、道具を替えてもう一度。",
  "途中で閉じたノートに最後の一行を。",
  "もう必要のない習慣を一つ休んでみて。",
  "懐かしい人に、思い出の写真を一枚送って。",
  "大事な贈り物を手に取って、もらった日を思い出して。",
  "まだ言葉にならない思いつきを、形だけ描いて。",
  "街で目を引いた色を一つ記録して。",
  "来週の予定に何も決めない時間を残して。",
  "次に使う道具を手の届く場所に。",
  "初めての素材を少しだけ試して。",
  "完成した作品を置きたい場所を描いて。",
  "将来の計画に別の結末を一つ書き足して。",
  "一緒に作りたい人への招待文を下書きして。",
  "大事な人と次に会う日の楽しみを一つ決めて。",
];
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
  const zone = Math.floor(d / 9);
  return {
    d,
    theme: "命栄衰安危成壊友親業栄衰安危成壊友親胎栄衰安危成壊友親"[d],
    period: ["現在", "過去", "未来"][zone],
    meaning: meanings[d],
    action: actions[d],
  };
}
const moons = {
  新月: ["潜在能力", "黒・群青・紫", "ポーチ", "万年筆"],
  三日月: ["発見", "ミント・黄・ライム", "スニーカー", "カメラ"],
  上弦: ["突破", "黒・朱赤・金", "ベルト", "ブーツ"],
  十三夜: ["洗練", "ベージュ・白・淡い金", "スカーフ", "腕時計"],
  満月: ["充足", "アイボリー・金・赤", "ピアス", "花束"],
  十六夜: ["慈愛", "桃色・生成り・ピンク", "ニット", "ハンカチ"],
  更待月: ["余韻", "モーヴ・ワイン・琥珀", "香水", "キャンドル"],
  下弦: ["選別", "紺・深緑・グレー", "財布", "櫛"],
  有明月: ["想像力", "水色・藤色・銀", "色鉛筆", "ガラスの小物"],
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
  const [, colors, ...items] = moons[moon];
  const item = items[mod(ordinal(date) + S, items.length)];
  return { ...c, lunar, motive: moons[charms[S].moon][0], moon, colors, item };
}
