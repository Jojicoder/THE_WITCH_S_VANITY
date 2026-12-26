import { useEffect, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/limelight/latin.css";
import "@fontsource/bodoni-moda/latin-400-italic.css";
import "@fontsource/bodoni-moda/latin-700.css";
import "@fontsource/josefin-sans/latin-600.css";
import "@fontsource/josefin-sans/latin-600-italic.css";
import { themes, swatches } from "./themes";
import { Moon, Portrait, ObjectArt, Mandala, range } from "./art";
import { charms } from "./fortune/charms";
import { people } from "./fortune/texts";
import { host, lookup, read } from "./fortune/engine";
import "./style.css";
import { CharmTabs, type Section } from "./CharmTabs";

const ordered = [...charms].sort((a, b) => Number(a.no) - Number(b.no));
const byNo = (no: string) => ordered.find((c) => c.no === no);
function localDate() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
const dots = (date: string) => date.replaceAll("-", ".");
const pages = ["Home", "Collection", "Mandala", "About"];
function Header({ page, target }: { page: string; target: string | null }) {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <a className="brand" href="#home">
        <Moon />
        AYANTY
      </a>
      <button
        aria-label="メニュー"
        aria-expanded={open}
        className="menu"
        onClick={() => set(!open)}
      >
        {open ? "×" : "☰"}
      </button>
      <nav className={open ? "shown" : ""} aria-label="メイン">
        {pages.map((name) => (
          <a
            key={name}
            href={"#" + name.toLowerCase()}
            aria-current={page === name.toLowerCase() ? "page" : undefined}
            onClick={() => set(false)}
          >
            {name}
          </a>
        ))}
      </nav>
      <a
        className="charm-link"
        href={target ?? "#discover"}
        onClick={() => set(false)}
      >
        <span aria-hidden="true">✦</span> {target ? "MY CHARM" : "DISCOVER"}
      </a>
    </header>
  );
}
function CTA({
  to = "discover",
  children = "あなたのチャームを見つける",
}: {
  to?: string;
  children?: string;
}) {
  return (
    <a className="cta" href={"#" + to}>
      <span>✦</span>
      {children}
      <b>⟶</b>
    </a>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="stage">
          <div className="headline">
            <h1>
              <small className="ornament">THE</small>WITCH’S
              <strong>VANITY</strong>
            </h1>
            <div className="tag">Discover the magic within you.</div>
            <p>使う人が魔女。道具が、その人の星になる。</p>
            <CTA />
          </div>
          <Portrait />
        </div>
      </section>
      <Collection preview />
      <section className="story">
        <h2>Our Story</h2>
        <p>
          月が巡る二十七の宿を、魔女のドレッサーに並ぶ道具に見立てて。
          <br />
          AYANTY が贈る、あなたの感性をひもとく物語。
        </p>
        <CTA to="about">ブランドストーリー</CTA>
      </section>
    </>
  );
}
function Shelf({ items }: { items: typeof ordered }) {
  return (
    <div className="shelf">
      {items.map((c) => (
        <a
          key={c.no}
          href={"#object/" + c.no}
          style={themes[c.moon].style as CSSProperties}
        >
          <small>Nº {c.no}</small>
          <ObjectArt no={c.no} />
          <div>{people[c.id][0]}</div>
          {c.name}
        </a>
      ))}
    </div>
  );
}
function Collection({ preview = false }) {
  const Heading = preview ? "h2" : "h1";
  return (
    <section className={"catalog " + (preview ? "preview" : "full")}>
      <Heading className="ornament">The Collection</Heading>
      <p>27の魔法の道具</p>
      {preview ? (
        <>
          <Shelf items={ordered.slice(0, 6)} />
          <CTA to="collection">27チャームを見る</CTA>
        </>
      ) : (
        <>
          {["Glamour", "Secrets", "Alchemy"].map((title, i) => (
            <div key={title}>
              <h2>{title}</h2>
              <Shelf items={ordered.slice(i * 9, i * 9 + 9)} />
            </div>
          ))}
          <CTA />
        </>
      )}
    </section>
  );
}
function Discover({
  today,
  remember,
}: {
  today: string;
  remember: (url: string) => void;
}) {
  const [error, set] = useState("");
  const year = Number(today.slice(0, 4));
  return (
    <section className="discover">
      <Moon />
      <h1>Discover Your Magic</h1>
      <p>生年月日から、あなたの本命のチャームを見つけましょう。</p>
      <form
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          const date = Array.from(
            e.currentTarget.querySelectorAll("select"),
            (el) => el.value.padStart(2, "0"),
          ).join("-");
          let url;
          try {
            if (date > today) throw new RangeError();
            url = "#result/" + charms[host(lookup(date))].no;
          } catch {
            set("今日までの実在する日付を選んでください。");
            return;
          }
          remember(url);
          location.hash = url + "/daily";
        }}
      >
        <fieldset>
          <legend className="ornament">生年月日</legend>
          {["年", "月", "日"].map((unit, i) => (
            <label key={unit}>
              <select required defaultValue="" onChange={() => set("")}>
                <option value="" disabled>
                  {["YYYY", "MM", "DD"][i]}
                </option>
                {range([year - 1899, 12, 31][i]).map((n) => (
                  <option key={n}>{i ? n + 1 : year - n}</option>
                ))}
              </select>
              {unit}
            </label>
          ))}
        </fieldset>
        <div role="alert">{error}</div>
        <button className="cta">✦　診断する　⟶</button>
      </form>
      <p>
        生年月日を旧暦に直し、二十七宿から本命を選びます。
        <br />
        生年月日は保存・送信されません。
      </p>
    </section>
  );
}
function Reading({
  c,
  page,
  personal,
  date,
  onDate,
  onChoose,
}: {
  c: (typeof charms)[number];
  page: Section;
  personal: boolean;
  date: string;
  onDate: (date: string) => void;
  onChoose: (url: string) => void;
}) {
  const [name, bio] = people[c.id];
  const theme = themes[c.moon],
    month = page === "monthly",
    r = read(c.id, date),
    now = month ? r.monthly : r.daily,
    { outfit } = r;
  const period = `${dots(r.lunar.start)} 〜 ${dots(r.lunar.end)}`;
  const base = "#" + (personal ? "result" : "object") + "/" + c.no;
  return (
    <section
      className={"reading " + theme.layout}
      style={theme.style as CSSProperties}
    >
      <div className="edition">
        {personal ? "My Charm" : "The Collection"}
        <p>文章は仮原稿です</p>
      </div>
      <CharmTabs active={page} base={base} />
      <div className="spread">
        <div className="plate">
          <ObjectArt no={c.no} />
        </div>
        <article aria-live="polite">
          <div className="ornament">
            Nº {c.no} ✦ {c.name}・{c.persona}
          </div>
          <h1>{name}</h1>
          {page === "witch" ? (
            <>
              <p>{bio}</p>
              <p>
                {c.host}　✦　{c.moon}　✦　本命の月が象徴するものは「{r.motive}
                」。
              </p>
              <div className="tip">
                <b>今月</b> {r.monthly.theme}・{r.monthly.period}　
                <b>今日</b> {r.daily.theme}・{r.daily.period}
              </div>
              <button className="cta" onClick={() => onChoose("#result/" + c.no)}>
                ✦　MY CHARM に設定
              </button>
            </>
          ) : (
            <>
              <label className="when">
                占う日
                <input
                  type="date"
                  min="1900-01-01"
                  max="2100-12-31"
                  value={date}
                  onChange={(e) => onDate(e.target.value)}
                />
              </label>
              {page !== "outfit" && (
                <>
                  <p>{month ? period : dots(date)}</p>
                  <b>
                    {now.theme}・{now.period}
                  </b>
                  <h2>{now.meaning}</h2>
                  {(month ? r.monthlyText : r.dailyText).map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </>
              )}
              {page !== "monthly" && (
                <div className="outfit">
                  <b>
                    {r.moon}の装い　✦　{charms[r.T].name}の日
                  </b>
                  <p>{outfit.phrase}</p>
                  <div className="swatches">
                    {[outfit.main, outfit.sub, outfit.accent].map((color) => (
                      <span key={color}>
                        <i style={{ background: swatches[color] }} />
                        {color}
                      </span>
                    ))}
                  </div>
                  <p>品物　{outfit.item}</p>
                </div>
              )}
              <details>
                <summary>結果の理由</summary>
                旧暦 {r.lunar.lunarYear}年{r.lunar.isLeapMonth ? "閏" : ""}
                {r.lunar.month}月{r.lunar.day}日
                {(["S", "Y", "M", "T"] as const).map((k, i) => (
                  <div key={k}>
                    {["本命", "年", "月", "日"][i]}　{charms[r[k]].host}　
                    {charms[r[k]].name}
                  </div>
                ))}
                月の距離 {r.Dm}　／　日の距離 {r.Dd}
              </details>
            </>
          )}
        </article>
      </div>
      <div className="back">
        <a className="underline underline-offset-8" href="#collection">
          コレクションへ
        </a>
        <span aria-hidden="true">✦</span>
        <a className="underline underline-offset-8" href="#discover">
          診断する
        </a>
      </div>
    </section>
  );
}
function Info({ about }: { about: boolean }) {
  return (
    <section className="info">
      <Mandala />
      <article>
        <h1>{about ? "About AYANTY" : "Celestial Mandala"}</h1>
        {about ? (
          <>
            <h2>使う人が魔女。道具が、その人の星になる。</h2>
            <p>
              舞台は1920年代のパリ。架空の化粧品店 AYANTY
              の奥には、魔女のドレッサーがあります。鏡に向かい、口紅を選び、香水をまとう。自分の姿を自分で決める、その小さな魔法を私たちは大切にしています。
            </p>
            <p>
              宿曜占星術の二十七宿に着想を得て、月の宿を身近な道具へと置き換えた創作占いです。二十七の道具それぞれに、今日と今月の物語があります。
            </p>
            <CTA />
          </>
        ) : (
          <>
            <h2>星曼荼羅　✦　3・9・27</h2>
            <p>
              三角形を囲む九つの星。その外側を、二十七の宿に対応する道具が宿の順に巡ります。
            </p>
            <CTA to="collection">道具を見に行く</CTA>
          </>
        )}
      </article>
    </section>
  );
}
function lastCharm() {
  try {
    const url = sessionStorage.getItem("ayanty.charm");
    if (url && byNo(url.replace("#result/", ""))) return url;
  } catch {
    /* Storage can be disabled. */
  }
  return null;
}
function App() {
  const [target, setTarget] = useState(lastCharm);
  function remember(url: string) {
    setTarget(url);
    try {
      sessionStorage.setItem("ayanty.charm", url);
    } catch {
      /* Retain only in memory. */
    }
  }
  // 「今日」は閲覧地の午前0時で切り替える。
  const [today, setToday] = useState(localDate);
  useEffect(() => {
    const timer = setInterval(() => setToday(localDate()), 30000);
    return () => clearInterval(timer);
  }, []);
  const [picked, setPicked] = useState("");

  const [hash, set] = useState(location.hash);
  const [page, no, tab] = hash.slice(1).split("/");
  const c = byNo(no) ?? ordered[0];
  const section =
    tab === "monthly" || tab === "daily" || tab === "outfit" ? tab : "witch";
  useEffect(() => {
    const change = () => set(location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (hash) document.querySelector("main")?.focus({ preventScroll: true });
    document.title =
      (document.querySelector("h1")?.innerText.replaceAll("\n", " ") ||
        "Vanity") + " — AYANTY";
  }, [hash]);
  return (
    <>
      <Header
        key={hash}
        page={page === "object" ? "collection" : page || "home"}
        target={target}
      />
      <main key={"view" + hash} tabIndex={-1}>
        {page === "discover" ? (
          <Discover today={today} remember={remember} />
        ) : page === "collection" ? (
          <Collection />
        ) : page === "mandala" || page === "about" ? (
          <Info about={page === "about"} />
        ) : page === "object" || page === "result" ? (
          <Reading
            c={c}
            page={section}
            personal={page === "result"}
            date={picked || today}
            onDate={setPicked}
            onChoose={(url) => {
              remember(url);
              location.hash = url + "/daily";
            }}
          />
        ) : (
          <Home />
        )}
      </main>
      <footer>
        <a href="#home">AYANTY</a>
        <span>© AYANTY　✦　DESIGN PROTOTYPE</span>
        <a href="#about">ABOUT</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
