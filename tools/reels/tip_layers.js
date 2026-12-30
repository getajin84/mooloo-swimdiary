// make_reel.py 가 부르는 글씨 레이어·끝카드 렌더러.
//   node tools/reels/tip_layers.js <layers.json>
//   → t1.png(제목+부제), t2.png~t5.png(장면 문구, 없으면 투명), end.mp4(3초 로고·App Store 끝카드)
// 글씨는 1080x1920 기준 y 240~1680(프로필 3:4 격자 안전 영역) 안에 둔다.
// 글꼴은 render/node_modules(pretendard). 브라우저 경로가 안 맞으면 PW_CHROMIUM 환경 변수로 지정.
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..', '..');
const nm = path.join(root, 'render', 'node_modules');
const { chromium } = require(require.resolve('playwright', { paths: [path.join(root, 'render')] }));
const L = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = L.out;
const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])).split('|').join('<br>');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'render', 'assets', 'logo.png')).toString('base64');
const css = (w) => `<link rel="stylesheet" href="file://${nm}/pretendard/dist/web/static/Pretendard-${w}.css">`;
const head = `<meta charset="utf-8">${css('ExtraBold')}${css('Bold')}${css('Medium')}
<style>html,body{margin:0;width:1080px;height:1920px;background:transparent;font-family:Pretendard;overflow:hidden}
.c{position:absolute;left:0;right:0;text-align:center}
.pill{display:inline-block;background:#fff;border-radius:60px;padding:18px 48px;font-weight:500;font-size:50px;color:#2B3A42;box-shadow:0 6px 24px rgba(30,74,92,.18)}
.cap{display:inline-block;background:rgba(255,255,255,.92);border-radius:48px;padding:30px 56px;font-weight:800;font-size:76px;line-height:1.3;letter-spacing:-1.5px;color:#1E4A5C;box-shadow:0 8px 28px rgba(30,74,92,.18)}</style>`;
const lines = String(L.title || '').split('|').length;
const titleColor = L.title_light ? 'color:#fff;text-shadow:0 4px 18px rgba(10,30,60,.55)' : 'color:#1E4A5C';
const t1 = `${head}<div class="c" style="top:256px;font-weight:800;font-size:104px;line-height:1.2;letter-spacing:-2px;${titleColor}">${esc(L.title)}</div>
${L.subtitle ? `<div class="c" style="top:${256 + 125 * lines + 22}px"><span class="pill">${esc(L.subtitle)}</span></div>` : ''}`;
const cap = (t) => `${head}${t ? `<div class="c" style="top:300px"><span class="cap">${esc(t)}</span></div>` : ''}`;
const bubbles = Array.from({ length: 14 }, (_, i) => { const x = (i * 137) % 1000 + 20, s = 24 + (i * 29) % 60, d = (i * 0.37) % 3; return `<div class="b" style="left:${x}px;width:${s}px;height:${s}px;animation-delay:-${d}s;animation-duration:${3 + (i % 3)}s"></div>`; }).join('');
const end = `${head}<style>body{background:linear-gradient(180deg,#BFEFF5 0%,#7FD8E6 100%)}
.b{position:absolute;bottom:-120px;border-radius:50%;background:rgba(255,255,255,.55);border:3px solid rgba(255,255,255,.9);animation:up linear infinite}
@keyframes up{from{transform:translateY(0)}to{transform:translateY(-2200px)}}
@keyframes pop{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.08);opacity:1}100%{transform:scale(1)}}
@keyframes bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-22px) rotate(2deg)}}
@keyframes rise{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.logo{animation:pop .6s ease-out both}.logo img{width:640px;animation:bob 1.6s ease-in-out .6s infinite}
.t1{animation:rise .5s ease-out .5s both}.t2{animation:rise .5s ease-out .8s both}
.cta{display:inline-block;background:#1E4A5C;color:#fff;border-radius:70px;padding:30px 64px;font-weight:800;font-size:62px;box-shadow:0 10px 30px rgba(30,74,92,.3);animation:pulse 1s ease-in-out 1.3s infinite}</style>
${bubbles}
<div class="c logo" style="top:640px"><img src="${logo}"></div>
<div class="c t1" style="top:900px;font-weight:800;font-size:72px;color:#1E4A5C;letter-spacing:-1px">내 수영 기록, 물루에서</div>
<div class="c t2" style="top:1080px"><span class="cta">App Store 무료 다운로드</span></div>
<div class="c t2" style="top:1260px;font-weight:500;font-size:44px;color:#2B5A6A">기록 · 챌린지 · 랭킹을 한 앱에서</div>`;

(async () => {
  const opt = process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {};
  let b;
  try { b = await chromium.launch(opt); } catch (e) {
    const guess = fs.readdirSync('/opt/pw-browsers').filter((d) => d.startsWith('chromium-')).map((d) => `/opt/pw-browsers/${d}/chrome-linux64/chrome`).find((p) => fs.existsSync(p));
    if (!guess) throw e;
    b = await chromium.launch({ executablePath: guess });
  }
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const tmp = path.join(out, '_layer.html');
  const shot = async (html, file, transparent) => {
    fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.ready);
    if (file) await p.screenshot({ path: path.join(out, file), omitBackground: transparent });
  };
  const caps = L.captions || [];
  await shot(t1, 't1.png', true);
  for (let i = 1; i < caps.length; i++) await shot(cap(caps[i]), `t${i + 1}.png`, true);
  if (!fs.existsSync(path.join(out, 'end.mp4'))) {
    await shot(end, null);
    await p.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    const fd = path.join(out, 'endf');
    fs.mkdirSync(fd, { recursive: true });
    for (let i = 0; i < 90; i++) {
      await p.evaluate((t) => document.getAnimations().forEach((a) => (a.currentTime = t)), (i * 1000) / 30);
      await p.screenshot({ path: path.join(fd, String(i).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 92 });
    }
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', path.join(fd, '%03d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', path.join(out, 'end.mp4')]);
    fs.rmSync(fd, { recursive: true });
  }
  fs.unlinkSync(tmp);
  await b.close();
  console.log('layers ok', out);
})();
