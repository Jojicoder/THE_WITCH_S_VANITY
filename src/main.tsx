import { lazy, Suspense, useEffect, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/limelight/latin.css";
import "@fontsource/bodoni-moda/latin-400-italic.css";
import "@fontsource/bodoni-moda/latin-700.css";
import "@fontsource/josefin-sans/latin-600.css";
import "@fontsource/josefin-sans/latin-600-italic.css";
import { objects, monthly, outfits } from "./data";
import { themes } from "./themes";
import { Moon, Portrait, ObjectArt, Mandala, range } from "./art";
import "./style.css";
import { CharmTabs, type Section } from "./CharmTabs";

const Preview = import.meta.env.DEV
  ? lazy(() => import("./fortune/Preview"))
  : null;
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
  children = "あなたの道具を見つける",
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
function Collection({ preview = false }) {
  const Heading = preview ? "h2" : "h1";
  return (
    <section className={"catalog " + (preview ? "preview" : "full")}>
      <Heading className="ornament">The Collection</Heading>
      <p>魔法の道具たち</p>
      <div className="shelf">
        {objects.map(([name, jp], i) => (
          <a
            key={name}
            href={"#object/" + i}
            style={themes[i].style as CSSProperties}
          >
            <small>Nº {String(i + 1).padStart(2, "0")}</small>
            <ObjectArt i={i} />
            <div>{name}</div>
            {jp}
          </a>
        ))}
      </div>
      {preview ? (
        <CTA to="collection">コレクションを見る</CTA>
      ) : (
        <>
          <p>全27種のうち、6種を先行展示中</p>
          <CTA />
        </>
      )}
    </section>
  );
}
function Discover({ remember }: { remember: (url: string) => void }) {
  const now = new Date();
  const [error, set] = useState("");
  return (
    <section className="discover">
      <Moon />
      <h1>Discover Your Magic</h1>
      {Preview && (
        <a className="underline underline-offset-4" href="#charms">
          開発用　✦　27種のチャームで試算する
        </a>
      )}
      <p>生年月日から、あなたの魔法の道具を見つけましょう。</p>
      <form
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          const [y, m, d] = Array.from(
            e.currentTarget.querySelectorAll("select"),
            (el) => +el.value,
          );
          const date = new Date(y, m - 1, d);
          if (date.getMonth() !== m - 1 || date > now) {
            set("今日までの実在する日付を選んでください。");
            return;
          }
          const url = "#result/" + ((y + m + d) % objects.length);
          remember(url);
          location.hash = url;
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
                {range([130, 12, 31][i]).map((n) => (
                  <option key={n}>{i ? n + 1 : now.getFullYear() - n}</option>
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
        デザイン確認用のサンプル診断です。
        <br />
        生年月日は保存・送信されません。
      </p>
    </section>
  );
}
function Reading({
  i,
  page,
  personal,
}: {
  i: number;
  page: Section;
  personal: boolean;
}) {
  const [item, primary, secondary, swatch, accent] = outfits[i];
  const [name, jp, symbol, bio, ...day] = objects[i];
  const theme = themes[i],
    isMonth = page === "monthly",
    fortune = isMonth || page === "daily";
  const [title, intro, ...tips] = isMonth ? monthly[i] : day;
  const date = new Date().toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: isMonth ? undefined : "numeric",
  });
  return (
    <section
      className={"reading " + theme.layout}
      style={theme.style as CSSProperties}
    >
      <div className="edition">
        {personal ? "My Charm" : "The Collection"}
        <p>デザイン確認用のサンプルです</p>
      </div>
      <CharmTabs
        active={page}
        base={"#" + (personal ? "result" : "object") + "/" + i}
      />
      <div className="spread">
        <div className="plate">
          <ObjectArt i={i} />
        </div>
        <article>
          <div className="ornament">
            Nº {String(i + 1).padStart(2, "0")} ✦ {jp}・{symbol}
          </div>
          <h1>{name}</h1>
          {page === "outfit" ? (
            <>
              <p>{date}</p>
              <h2>{item}</h2>
              <p>{day[4]}</p>
              <div className="swatches">
                <span>
                  <i style={{ background: swatch }} />
                  {primary}
                </span>
                <span>
                  <i style={{ background: accent }} />
                  {secondary}
                </span>
              </div>
            </>
          ) : fortune ? (
            <>
              <p>{date}</p>
              <h2>{title}</h2>
              <p>{intro}</p>
              {tips.map((tip, n) => (
                <div className="tip" key={n}>
                  <b>{["制作・仕事", "対人・恋愛", "身支度"][n]}</b> {tip}
                </div>
              ))}
            </>
          ) : (
            <p>{bio}</p>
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
              宿曜占星術の二十七宿に着想を得て、月の宿を身近な道具へと置き換えた創作占いです。今は六つの道具を、サンプルの物語とともにご覧いただけます。
            </p>
            <CTA />
          </>
        ) : (
          <>
            <h2>星曼荼羅　✦　3・9・27</h2>
            <p>
              三角形を囲む九つの星。その外側には、月が巡る二十七の宿。内側に浮かぶ道具とともに、月と星のリズムを描きました。
            </p>
            <p>道具の配置はイメージです。正式な宿との対応は未定です。</p>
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
    if (url && /^#result\/\d+$/.test(url) && objects[Number(url.split("/")[1])])
      return url;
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
  const [trial, setTrial] = useState({ id: 2, date: "2027-07-05" });

  const [hash, set] = useState(location.hash);
  const [page, id, tab] = hash.slice(1).split("/");
  const i = objects[Number(id)] ? Number(id) : 0;
  const route = page === "result" || page === "object" ? tab : page;
  const section =
    route === "monthly" || route === "daily" || route === "outfit"
      ? route
      : "witch";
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
  }, [hash, i]);
  return (
    <>
      <Header
        key={hash}
        page={page === "object" ? "collection" : page || "home"}
        target={target}
      />
      <main key={"view" + hash} tabIndex={-1}>
        {page === "charms" && Preview ? (
          <Suspense fallback={<p>読み込み中…</p>}>
            <Preview
              key={trial.id + trial.date}
              initial={trial}
              onChoose={(id, date) => {
                setTrial({ id, date });
                setTarget("#charms/mine");
                location.hash = "charms/mine";
              }}
            />
          </Suspense>
        ) : page === "discover" ? (
          <Discover remember={remember} />
        ) : page === "collection" ? (
          <Collection />
        ) : page === "mandala" || page === "about" ? (
          <Info about={page === "about"} />
        ) : ["daily", "monthly", "object", "result"].includes(page) ? (
          <Reading i={i} page={section} personal={page === "result"} />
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
