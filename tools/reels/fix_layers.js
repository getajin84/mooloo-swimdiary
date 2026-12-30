// ✕→✓ 자세 교정 릴스("format": "fix")의 장면 렌더러. fix_reel.py 가 부른다.
//   node tools/reels/fix_layers.js <spec.json> <work 폴더>
//   → f1.mp4~ (컷마다 하나, 전환에 쓸 0.2초를 뒤에 더 붙인다)
// 컷 종류: clip = 움직이는 영상 구간, mark = 그림 + 표시, compare = ✕·✓ 위아래 비교.
// 좌표는 1080x1920 그림 기준. 표시(선·화살표)는 그림과 같이 확대되고, 제목·문구는 고정이다.
const path = require('path'), fs = require('fs');
const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..', '..');
const { chromium } = require(require.resolve('playwright', { paths: [path.join(root, 'render')] }));
const S = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), W = path.resolve(process.argv[3]);
const nm = path.join(root, 'render', 'node_modules');
const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).split('|').join('<br>');
const RED = '#E5394B', GREEN = '#12A66A';
const css = ['ExtraBold', 'Bold'].map((w) => `<link rel="stylesheet" href="file://${nm}/pretendard/dist/web/static/Pretendard-${w}.css">`).join('');
const head = `<meta charset="utf-8">${css}<style>*{box-sizing:border-box}html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:transparent;font-family:Pretendard}
.c{position:absolute;left:0;right:0;text-align:center}.g{position:absolute;inset:0}.g>img,svg{position:absolute;inset:0;width:1080px;height:1920px}
.h{font-weight:800;color:#1E4A5C;letter-spacing:-2px;line-height:1.2}
.bd{display:inline-flex;align-items:center;gap:20px;background:#fff;border-radius:70px;padding:14px 40px 14px 16px;font-weight:700;font-size:50px;color:#1b2b32;box-shadow:0 8px 26px rgba(30,74,92,.2)}
.ic{display:inline-flex;align-items:center;justify-content:center;border-radius:50%}
@keyframes pop{0%{transform:scale(.4);opacity:0}65%{transform:scale(1.1);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes fade{from{opacity:0}to{opacity:1}}
.pop{animation:pop .45s ease-out both}.in{animation:in .35s ease-out both}</style>`;
const icon = (ok, s) => `<span class="ic" style="width:${s}px;height:${s}px;background:${ok ? GREEN : RED}"><svg style="position:static;width:${s * .6}px;height:${s * .6}px" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"><path d="${ok ? 'M4 13l5.5 5.5L20 7' : 'M5 5l14 14M19 5L5 19'}"/></svg></span>`;
const arrow = ([x1, y1, x2, y2], col, i) => { const d = Math.sign(y2 - y1) || 1; return `<g style="animation:nudge${d > 0 ? 'D' : 'U'} .8s ease-in-out ${.6 + i * .5}s infinite"><g style="animation:fade .3s ${.6 + i * .5}s both"><path d="M${x1} ${y1}L${x2} ${y2 - d * 30}" stroke="#fff" stroke-width="42" stroke-linecap="round"/><path d="M${x2 - 58} ${y2 - d * 56}L${x2} ${y2}L${x2 + 58} ${y2 - d * 56}" stroke="#fff" stroke-width="42" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${x1} ${y1}L${x2} ${y2 - d * 10}M${x2 - 58} ${y2 - d * 56}L${x2} ${y2}L${x2 + 58} ${y2 - d * 56}" stroke="${col}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g></g>`; };
const dash = (x1, y1, x2, y2, col, dl) => `<mask id="m${dl * 10}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><path pathLength="1" d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="60" stroke-dasharray="1" style="animation:draw .6s ease-out ${dl}s both"/></mask><g mask="url(#m${dl * 10})"><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-dasharray="26 26"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="10" stroke-linecap="round" stroke-dasharray="26 26"/></g>`;
const pic = (k) => 'file://' + path.join(W, S[k] || k);
const TAIL = 0.2;
const kf = `<style>@keyframes nudgeU{50%{transform:translateY(-16px)}}@keyframes nudgeD{50%{transform:translateY(16px)}}</style>`;
function page(sc) {
  if (sc.kind === 'compare') {
    const half = (k, ok, top, h, y, label, d) => `<div style="position:absolute;left:0;top:${top}px;width:1080px;height:${h}px;overflow:hidden"><img src="${pic(k)}" style="position:absolute;top:${-y}px;width:1080px;height:1920px"><div style="position:absolute;left:36px;top:${label}px"><span class="bd pop" style="animation-delay:${d}s">${icon(ok, 78)}${esc(sc.labels[ok ? 1 : 0])}</span></div></div>`;
    return `${head}<style>body{background:#F3EFEC}</style><div class="c h" style="top:252px;font-size:88px">${esc(sc.text)}</div>${half('wrong', false, 480, 700, 740, 22, .2)}${half('right', true, 1192, 728, 800, 350, .9)}`;
  }
  const col = sc.ok ? GREEN : RED, [z0, z1] = sc.zoom, o = sc.origin;
  let m = '';
  if (sc.line) m += dash(...sc.line[0], ...sc.line[1], col, .3);
  if (sc.gaze) m += dash(...sc.gaze, col, .4) + `<g style="animation:fade .3s .95s both"><circle cx="${sc.gaze[2]}" cy="${sc.gaze[3]}" r="34" fill="${col}" stroke="#fff" stroke-width="10"/></g>`;
  (sc.arrows || []).forEach((a, i) => { m += arrow(a, col, i); });
  return `${head}${kf}<style>@keyframes z{from{transform:scale(${z0})}to{transform:scale(${z1})}}</style>
<div class="g" style="transform-origin:${o[0]}% ${o[1]}%;animation:z ${sc.sec}s linear both"><img id="pic" src="${sc.kind === 'clip' ? '' : pic(sc.img)}"><svg viewBox="0 0 1080 1920" fill="none">${m}</svg></div>${sc.light ? '<div class="g" style="background:linear-gradient(rgba(12,92,112,.92) 30%,rgba(12,92,112,0) 50%)"></div>' : ''}
${sc.title ? `<div class="c h" style="top:256px;font-size:112px">${esc(S.title)}</div><div class="c" style="top:556px"><span class="bd pop" style="animation-delay:.2s">${icon(false, 78)}${esc(S.badge)}</span></div>` : `<div class="c" style="top:250px"><span class="pop" style="display:inline-block">${icon(sc.ok, 116)}</span></div><div class="c h in" style="top:392px;font-size:96px;${sc.light ? 'color:#fff;text-shadow:0 4px 20px rgba(10,50,80,.6);' : ''}">${esc(sc.text)}</div>`}`;
}
(async () => {
  let b;
  try { b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {}); } catch (e) {
    const guess = fs.readdirSync('/opt/pw-browsers').filter((d) => d.startsWith('chromium-')).map((d) => `/opt/pw-browsers/${d}/chrome-linux64/chrome`).find((p) => fs.existsSync(p));
    if (!guess) throw e;
    b = await chromium.launch({ executablePath: guess });
  }
  await Promise.all(S.scenes.map(async (sc, k) => {
    const n = k + 1, d = path.join(W, 'o' + n), cd = path.join(W, 'clip' + n), N = Math.round((sc.sec + TAIL) * 30);
    for (const x of [d, cd]) { fs.rmSync(x, { recursive: true, force: true }); fs.mkdirSync(x); }
    if (sc.kind === 'clip') execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(sc.from || 0), '-i', path.join(W, sc.clip), '-vf', 'fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920', '-frames:v', String(N), '-q:v', '2', path.join(cd, '%03d.jpg')]);
    const have = fs.readdirSync(cd).length;
    const f = path.join(W, `_p${n}.html`); fs.writeFileSync(f, page(sc));
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    for (let i = 0; i < N; i++) {
      const src = have ? 'file://' + path.join(cd, String(Math.min(i + 1, have)).padStart(3, '0') + '.jpg') : null;
      await p.evaluate(async ([t, src]) => { document.getAnimations().forEach((a) => (a.currentTime = t)); if (src) { const im = document.getElementById('pic'); im.src = src; await im.decode(); } }, [(i * 1000) / 30, src]);
      await p.screenshot({ path: path.join(d, String(i).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 93 });
    }
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', path.join(d, '%03d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', path.join(W, `f${n}.mp4`)]);
    for (const x of [d, cd]) fs.rmSync(x, { recursive: true });
    fs.unlinkSync(f);
  }));
  await b.close();
})();
