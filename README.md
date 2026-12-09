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
| `support.html` | よくある質問・お問い合わせ |
| `privacy.html` | プライバシーポリシー |
| `404.html` | 見つからないページ |
| `assets/style.css` | 全ページ共通のスタイル |
| `assets/main.js` | ホーム画面の再現、スライダー、スマホ下部のボタン、目次 |
| `assets/icon.svg` / `favicon.svg` | アプリアイコン（SVG） |
| `og.png` / `apple-touch-icon.png` | SNS共有用の画像とホーム画面用アイコン。`tools/` から書き出し |
| `_headers` | Cloudflare Pages 用のヘッダー設定 |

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

どのリンクも相対パスなので、ルートでもサブディレクトリでも動きます（`404.html` のトップへのリンクだけは `/` です）。

公開URLが決まったら、各ページの `<head>` に次を足すと、SNSで共有したときに画像が出ます（URLは実際のものに置き換え）。

```html
<link rel="canonical" href="https://example.com/">
<meta property="og:url" content="https://example.com/">
<meta property="og:image" content="https://example.com/og.png">
```

あわせて `sitemap.xml` を作り、`robots.txt` に `Sitemap:` 行を足してください。
