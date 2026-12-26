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

## 27 Charms

仕様書 v1.1 に沿って、公開画面に27種すべてを出しています。URL は `#object/10/daily`、診断結果は `#result/10` のようにチャーム番号を使います。生年月日は保存・送信しません。

- **絵**: `artwork/64/` の64pxドット絵27枚（透過PNG）。ファイル名の先頭2桁がチャーム番号です。`artwork/512/` は画面では使っていません。
- **文章と装い**: `src/fortune/texts.ts`。すべて仮原稿です。
- **配色と構図**: `src/themes.ts`。象徴の月ごとに9種類です。
- **旧暦**: `src/fortune/lunar-months.json`（1900〜2100年）は `node scripts/gen-lunar.mjs` で生成します。日本標準時の朔と中気を [astronomy-engine](https://github.com/cosinekitty/astronomy) で計算し、冬至を含む月を11月とします（2033年は閏11月）。仕様書の2027年の表とは一致しますが、暦の出典と採用規則は公開前の承認事項です（p.13）。過去の暦は当時実際に使われた暦とは異なる場合があります。
- `npm run test:fortune` で計算を照合できます。

人物画は生成した透過素材です。月と放射線は SVG で描画します。Limelight、Bodoni Moda、Josefin Sans は Fontsource 経由でローカル配信し、SIL Open Font License 1.1 の各ライセンスを public に同梱しています。日本語は端末の明朝系フォントを使います。
