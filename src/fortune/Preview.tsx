import { useState } from "react";
import { Moon } from "../art";
import { charms } from "./charms";
import { host, read } from "./engine";
import "./preview.css";
import { CharmTabs, type Section } from "../CharmTabs";

const ordered = [...charms].sort((a, b) => Number(a.no) - Number(b.no));
const md = (date: string) =>
  date.slice(5).split("-").map(Number).join("月") + "日";
export default function Preview({
  initial,
  onChoose,
}: {
  initial: { id: number; date: string };
  onChoose: (id: number, date: string) => void;
}) {
  const [id, setId] = useState(initial.id);
  const [date, setDate] = useState(initial.date);
  const [tab, setTab] = useState<Section>("witch");
  const month = tab === "monthly";
  const [lunar, setLunar] = useState(false);
  const [m, setM] = useState(4),
    [d, setD] = useState(2);
  const S = lunar ? host({ month: m, day: d }) : id;
  const birth = charms[S];
  const r = date >= "2027-01-01" && date <= "2027-12-31" ? read(S, date) : null;
  const theme = month ? r?.monthly : r?.daily;
  return (
    <section className="almanac">
      <Moon />
      <h1>27 Charms</h1>
      <p>2027年の試算用カレンダー　✦　文章は仮原稿です</p>
      <div className="controls">
        <label>
          本命の指定
          <select
            value={lunar ? "lunar" : "manual"}
            onChange={(e) => setLunar(e.target.value === "lunar")}
          >
            <option value="manual">チャーム</option>
            <option value="lunar">旧暦の誕生日</option>
          </select>
        </label>
        {lunar ? (
          <>
            <label>
              旧暦月
              <select value={m} onChange={(e) => setM(+e.target.value)}>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
            </label>
            <label>
              旧暦日
              <select value={d} onChange={(e) => setD(+e.target.value)}>
                {Array.from({ length: 30 }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
            </label>
          </>
        ) : (
          <label>
            本命
            <select value={id} onChange={(e) => setId(+e.target.value)}>
              {ordered.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.no}　{c.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          占う日
          <input
            type="date"
            min="2027-01-01"
            max="2027-12-31"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
      </div>
      {lunar && (
        <p>変換済みの旧暦月日を指定します。閏月も同じ月を選んでください。</p>
      )}
      {r && theme ? (
        <article aria-live="polite">
          <strong>
            № {birth.no}　{birth.name}　✦　{birth.persona}
          </strong>
          <CharmTabs active={tab} onSelect={setTab} />
          {tab === "witch" ? (
            <>
              <h2>
                {birth.host}　✦　{birth.moon}
              </h2>
              <p>本命の月が象徴するものは「{r.motive}」。</p>
              <button className="choose" onClick={() => onChoose(S, date)}>
                MY CHARM に設定
              </button>
            </>
          ) : tab === "outfit" ? (
            <>
              <p>{date.replaceAll("-", ".")}</p>
              <h2>{r.moon}の装い</h2>
              <p>{charms[r.T].name}の日</p>
              <div className="outfit">
                {r.item}
                <br />
                {r.colors}
              </div>
            </>
          ) : (
            <>
              <p>
                {month
                  ? r.lunar.start.replaceAll("-", ".") +
                    " 〜 " +
                    (r.lunar.end.slice(0, 4) !== r.lunar.start.slice(0, 4)
                      ? r.lunar.end.replaceAll("-", ".")
                      : md(r.lunar.end))
                  : date.replaceAll("-", ".")}
              </p>
              <strong>
                {theme.theme}・{theme.period}
              </strong>
              <h2>{theme.meaning}</h2>
              <p>{theme.action}</p>
              {month && (
                <div className="outfit">
                  年のチャーム　{charms[r.Y].name}　／　月のチャーム　
                  {charms[r.M].name}
                </div>
              )}
            </>
          )}
          <details>
            <summary>結果の理由</summary>
            旧暦 {r.lunar.lunarYear}年{r.lunar.month}月{r.lunar.day}日<br />
            {(["S", "Y", "M", "T"] as const).map((k, i) => (
              <div key={k}>
                {["本命", "年", "月", "日"][i]}　{k} = {r[k]}　
                {charms[r[k]].host}　{charms[r[k]].name}
              </div>
            ))}
            月の距離 Dm = ({r.M} − {S}) mod 27 = {r.Dm}
            <br />
            日の距離 Dd = ({r.T} − {S}) mod 27 = {r.Dd}
          </details>
        </article>
      ) : (
        <p role="alert">2027年の実在する日付を選んでください。</p>
      )}
    </section>
  );
}
