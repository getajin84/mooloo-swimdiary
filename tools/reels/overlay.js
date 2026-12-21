// 릴스 글씨 레이어(1080x1920 PNG)를 수영일기와 같은 Gaegu 글꼴로 만든다.
//   node tools/reels/overlay.js <ep> "<제목>" "<첫 장면 한 줄>" <출력폴더>
//     → title.png(투명, 그림일기풍 첫 장면 위), end.png(마지막 카드)
//   node tools/reels/overlay.js tip "<큰 제목, | 로 줄바꿈>" "<알약 부제>" <출력폴더>
//     → tip_title.png(투명, 애니풍 영상 위: 굵은 고딕 큰 제목 + 흰 알약 부제), end.png
// 글꼴은 render/node_modules/@fontsource 를 쓴다(render 에서 npm i 한 번).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const [ep, title, hook, out] = process.argv.slice(2);
const root = path.resolve(__dirname, '..', '..');
const nm = path.join(root, 'render', 'node_modules');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'render', 'assets', 'logo.png')).toString('base64');
const head = `<meta charset="utf-8">
<link rel="stylesheet" href="file://${nm}/@fontsource/gaegu/700.css">
<link rel="stylesheet" href="file://${nm}/pretendard/dist/web/static/Pretendard-ExtraBold.css">
<link rel="stylesheet" href="file://${nm}/pretendard/dist/web/static/Pretendard-Medium.css">
<style>html,body{margin:0;width:1080px;height:1920px;background:transparent;font-family:Gaegu;font-weight:700;color:#4A3F45}
.c{position:absolute;left:0;right:0;text-align:center}</style>`;

const tipMode = ep === 'tip';
const big = (title || '').split('|').join('<br>');
const pages = {
  tip_title: `${head}
<div class="c" style="top:250px;font-family:Pretendard;font-weight:800;font-size:118px;line-height:1.22;letter-spacing:-2px;color:#1E4A5C">${big}</div>
<div class="c" style="top:${250 + 150 * (title || '').split('|').length + 40}px"><span style="display:inline-block;background:#fff;border-radius:60px;padding:22px 54px;font-family:Pretendard;font-weight:500;font-size:54px;color:#2B3A42;box-shadow:0 6px 24px rgba(30,74,92,.18)">${hook}</span></div>`,
  title: `${head}
<div class="c" style="top:250px;font-size:64px;color:#fff;text-shadow:0 3px 14px rgba(40,60,90,.45)">물루의 수영일기</div>
<div class="c" style="top:335px"><span style="display:inline-block;background:#FFF9F0;border:5px solid #4A3F45;border-radius:26px;padding:10px 36px;font-size:62px">EP.${ep} ${title}</span></div>
<div class="c" style="bottom:360px;font-size:72px;color:#fff;-webkit-text-stroke:3px #4A3F45;paint-order:stroke;text-shadow:0 4px 0 #4A3F45">${hook}</div>`,
  end: `${head}<style>body{background:#FEF7ED}</style>
<div class="c" style="top:640px;font-size:70px">물루의 수영일기</div>
<div class="c" style="top:740px;font-size:46px;color:#7E53FF">매일 새 이야기가 올라와요</div>
<div class="c" style="top:900px"><img src="${logo}" style="width:560px"></div>
<div class="c" style="top:1120px;font-size:44px">물루 앱에서 내 수영도 기록해 보세요</div>`,
};

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [name, html] of Object.entries(pages)) {
    if (tipMode ? name === 'title' : name === 'tip_title') continue;
    const tmp = path.join(out, `_${name}.html`);
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, `${name}.png`), omitBackground: name !== 'end' });
    fs.unlinkSync(tmp);
  }
  await browser.close();
  console.log('ok', out);
})();
