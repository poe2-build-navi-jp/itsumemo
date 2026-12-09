// OGP画像（og.png）とホーム画面用アイコン（apple-touch-icon.png）を、
// このフォルダの og.html と assets/icon.svg から書き出します。
//   node tools/build-images.cjs
// Playwright（Chromium）が必要です。
const path = require('path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const url = (p) => 'file://' + path.join(root, p);

(async () => {
  const browser = await chromium.launch();

  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto(url('tools/og.html'));
  await og.screenshot({ path: path.join(root, 'og.png') });

  // iOSが角を丸めるので、四角いまま書き出す
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await icon.goto(url('assets/icon.svg'));
  await icon.evaluate(() => { document.querySelector('rect').setAttribute('rx', '0'); });
  await icon.screenshot({ path: path.join(root, 'apple-touch-icon.png') });

  await browser.close();
  console.log('og.png と apple-touch-icon.png を書き出しました');
})();
