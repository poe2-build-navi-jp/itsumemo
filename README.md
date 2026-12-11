# itsumemo
イツメモ（「最後にやった日」を記録するiPhoneアプリ）の公式ウェブサイト

App Store: https://apps.apple.com/jp/app/%E3%82%A4%E3%83%84%E3%83%A1%E3%83%A2/id6829156247

## 中身

HTML・CSS・JavaScriptを手で書いた静的サイトです。フレームワークや外部ライブラリ、外部フォント、アクセス解析は使っていません。
アプリのアイコンや画面は、画像ではなくSVGとHTML/CSSで描いています。

| ファイル | 内容 |
| --- | --- |
| `index.html` | トップページ（さわれるホーム画面の再現、色のスライダー、機能、料金、プライバシー、よくある質問） |
| `guide.html` | 使い方ガイド |
| `meyasu.html` | 用事別・目安の日数一覧（シーツ・歯ブラシ・美容室・洗濯槽などの頻度と、出典） |
| `kiji/` | 読みもの（記事）。`kiji/index.html` が一覧。サブスク見直しのやり方・排水口掃除の頻度・換気扇フィルターの交換頻度・冷蔵庫掃除の頻度・空気清浄機のフィルター交換時期・カミソリの替え刃の交換時期・窓掃除の頻度・スポンジの交換頻度・浄水器のカートリッジ交換時期・水槽の水換えの頻度・タオルの交換時期・爪切りの頻度・毛布を洗う頻度・布団カバーを洗う頻度・枕カバーを洗う頻度・お風呂掃除の頻度・家事リスト（頻度別）・名もなき家事リスト・洗濯槽の掃除のやり方・エアコンのフィルター掃除の頻度・オイル交換の時期・布団を干す頻度・眉毛サロンの頻度・カーテンを洗う頻度・歯医者の定期検診の頻度・ネイルの頻度・犬のシャンプーの頻度・トイレ掃除の頻度・洗車の頻度・美容院の頻度・歯ブラシの交換時期・洗濯槽の掃除頻度・シーツ交換の頻度 |
| `support.html` | よくある質問・お問い合わせ |
| `privacy.html` | プライバシーポリシー |
| `404.html` | 見つからないページ |
| `assets/style.css` | 全ページ共通のスタイル |
| `assets/main.js` | ホーム画面の再現、スライダー、スマホ下部のボタン、目次 |
| `assets/icon.svg` / `favicon.svg` | アプリアイコン（SVG） |
| `og.png` / `apple-touch-icon.png` | SNS共有用の画像とホーム画面用アイコン。`tools/` から書き出し |
| `_headers` | Cloudflare Pages 用のヘッダー設定 |
| `docs/kiji-daicho.md` | 記事台帳（記事ごとのメインキーワード・想定読者・ファイル名）。サイトには載せなくてよいファイル |

## 手元で見る

```sh
python3 -m http.server 8000
# http://localhost:8000/ を開く
```

## 画像を作り直す

`og.png` と `apple-touch-icon.png` は `tools/og.html` と `assets/icon.svg` から書き出しています。

```sh
node tools/build-images.cjs   # Playwright（Chromium）が必要
```

## 公開するとき

公開URLは https://itsumemo.pages.dev/ の想定です（Cloudflare Pages のプロジェクト名 `itsumemo`）。各ページの `canonical`・`og:url`・`og:image`、`sitemap.xml`、`robots.txt` の `Sitemap:` 行はこのURLで書いています。別のURLで公開するときは、この4か所の `itsumemo.pages.dev` を置き換えてください。

ページ間のリンクは相対パスです（`404.html` のトップへのリンクだけは `/` です）。
