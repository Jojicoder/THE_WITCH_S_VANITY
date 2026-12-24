# AYANTY — THE WITCH’S VANITY

1920年代のパリの化粧品広告に着想を得た、魔女のドレッサーのデザイン試作です。React と TypeScript、Vite、Tailwind CSS、CSS カスタムプロパティ、SVG で構成しています。静的ファイルだけで動作します。

## ローカルで試す

Node.js 24 と npm を想定しています。

```sh
npm ci
npm run dev
```

端末に表示された URL を開いてください。トップの「あなたの道具を見つける」で入力へ進めます。全テーマを比較するには Collection から道具を選んでください。

- `npm run build` で型チェック後に dist を生成します。
- `npm run preview` でビルド結果を確認します。
- `npm test` は Google Chrome がインストールされた Mac 向けです。ビルド後に Playwright がローカルの /vanity/ 配下で4画面幅、日付入力、主要な遷移、再読み込み、メニュー操作とコンソールエラーを検査します。スクリーンショットは /private/tmp/ayanty*.jpg に出力します。

## GitHub Pages

1. 公開してよいファイルだけを GitHub リポジトリに登録します。企画書や非公開原稿は含めません。
2. Settings → Pages → Build and deployment の Source に GitHub Actions を指定します。
3. main への push または Actions → Publish AYANTY → Run workflow でビルドし、dist のみを配信します。公開先は実行結果の github-pages に表示されます。

Vite の base は相対パスです。画面は #collection や #object/2 のようなハッシュで切り替えるため、リポジトリ配下でも直接リンクや再読み込みに対応します。Cloudflare Workers Static Assets への移行時も同じ dist を配信できます。将来サーバーでの処理や保存が必要になった段階で Workers、R2、D1 の利用とプライバシー設計を別途検討します。

## テーマと仮データ

- src/themes.ts の末尾にイラストID、背景色、装飾色、文字色、構図、書体、間隔、罫線を追加します。新しい構図は src/style.css にクラスを定義します。
- src/art.tsx の art に同じIDで SVG を追加します。中心を原点とする170角の座標系です。
- src/data.ts の objects と monthly に同じ順番で道具情報、日運、月運を追加します。添字が URL の識別子なので既存の順序は維持します。星曼荼羅の内周は初期6種だけの概念図です。
- src/main.tsx の Discover は年月日の和の余りで表示例を選びます。生年月日は送信・保存せず、URL には道具番号だけを使用します。診断後は結果のリンクだけを sessionStorage に保持し、同じタブの MY CHARM から戻れます。コレクションの閲覧では上書きしません。
- 全27種のうち6種の試作です。旧暦換算、宿の判定、三九法、11種類の関係テーマは未実装です。日付は端末の現地時間で、原稿は道具ごとの固定サンプルです。将来は monthly の選択を関係テーマ別の原稿取得に差し替えます。

人物画は生成した透過素材です。月、放射線、道具は SVG で描画します。Limelight、Bodoni Moda、Josefin Sans は Fontsource 経由でローカル配信し、SIL Open Font License 1.1 の各ライセンスを public に同梱しています。日本語は端末の明朝系フォントを使います。

## 27 Charms 試算画面（開発環境限定）

Node.js 24 で `npm run dev` を起動し、表示された URL の末尾に `#charms` を付けます。Discover の開発用リンクからも移動できます。公開ビルドには試算画面と専用データを含めません。試算の「私の魔女」で MY CHARM に設定すると、再読み込みまで選んだ本命と対象日を呼び出せます。

- 本命はチャームまたは変換済みの旧暦月日で指定します。旧暦の月の長さは出生年がないため照合せず、1〜30日を選べます。新暦の誕生日からの自動判定には別途、出生年を含む日本式の暦表が必要です。
- 対象日は2027年です。前後の月境界は期間の表示にも使用します。装いと行動文は試作用です。
- `npm run test:fortune` で計算単体を照合できます。開発用の宿 ID と既存のデザイン見本6件の配列番号は別です。
