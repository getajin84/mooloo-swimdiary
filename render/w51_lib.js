// EP.160~180 (2026-12 셋째 주 게시분) 공용 로컬 소품·배경·앱 화면
const L = require('./w50_lib');
const { P, LINE, sh, path, ell, ln, pencil, bg, tiles, water, rope, G, AP, AM, aT, aBtn, aCard, PW, PH, row, miniMap, avatarFig } = L;
const poolDetail = (tab, name) => `<rect width="200" height="96" fill="#BFE6F5"/><path d="M0,70 q25,-10 50,0 t50,0 t50,0 t50,0 V96 H0Z" fill="#9ED8EF"/>` +
  aT(14, 120, name, { size: 15, w: 800 }) +
  ['소개', '커뮤니티'].map((t, i) => aT(14 + i * 52, 146, t, { size: 12.5, col: t === tab ? LINE : '#B9B2C8', w: t === tab ? 800 : 600 })).join('') +
  `<rect x="${tab === '소개' ? 14 : 66}" y="152" width="${tab === '소개' ? 26 : 50}" height="3" rx="1.5" fill="${AP}"/>`;
const tag = (x, y, t, size = 30) => `<text x="${x}" y="${y}" font-family="Gaegu" font-weight="700" font-size="${size}" fill="${LINE}" text-anchor="middle">${t}</text>`;

// ── 배경
// 물속에서 내려다본 바닥 — 검은 선 끝 T자
const tFloor = (near = false) => bg('#9ED8EF') + tiles('#BFE6F5', '#A6D6EA', 46, 0, PH) +
  `<rect x="215" y="${near ? 0 : 0}" width="60" height="${near ? 380 : PH}" fill="#2F5466" opacity=".7"/>` +
  (near ? `<rect x="150" y="380" width="190" height="56" fill="#2F5466" opacity=".7"/><rect x="0" y="470" width="${PW}" height="70" fill="#E8F4FA"/>` +
    ln(`M0,470 H${PW}`, 5, '#7FA9BE') : '') +
  `<g opacity=".45">${[...Array(6)].map((_, i) => `<path d="M${i * 90 - 20},60 q30,-10 60,0" stroke="#fff" stroke-width="4" fill="none"/>`).join('')}</g>`;
// 화장실 앞 복도
const restroom = () => bg('#EEF2FA') + pencil(sh('rect', { x: 300, y: 70, width: 150, height: 330, rx: 8 }, '#DCE6F7', { lw: 3.4 }) + sh('rect', { x: -10, y: 430, width: PW + 20, height: 120 }, '#D7DDEB', { lw: 3.4 })) +
  `<circle cx="352" cy="120" r="14" fill="#7FC9EC"/><circle cx="398" cy="120" r="14" fill="#FF9EB8"/>` + `<text x="375" y="170" font-family="Gaegu" font-weight="700" font-size="24" fill="${LINE}" text-anchor="middle">화장실</text>`;
// 밤길 — 가로등
const nightStreet = () => bg('#3E3A66') + `<g opacity=".9">${[...Array(12)].map((_, i) => `<circle cx="${(i * 79) % 480 + 6}" cy="${(i * 41) % 160 + 10}" r="${1.6 + i % 3}" fill="#FFF6C9"/>`).join('')}</g>` +
  pencil(sh('rect', { x: -10, y: 430, width: PW + 20, height: 120 }, '#5A567E', { lw: 3.4 }) + ln('M430,430 V120', 8, '#8C88AE')) +
  `<path d="M430,120 q-30,0 -40,20 h80 q-10,-20 -40,-20z" fill="#FFE9A8" stroke="${LINE}" stroke-width="2.6"/><path d="M390,140 L330,430 H530 L470,140Z" fill="#FFF6C9" opacity=".18"/>`;
// 탈의실 탈수기 앞
const spinRoom = () => tiles('#EEF6FF', '#D9E7F5', 52) + pencil(sh('rect', { x: 300, y: 200, width: 150, height: 220, rx: 14 }, '#E4E9F2', { lw: 3.4 }) +
  sh('ellipse', { cx: 375, cy: 250, rx: 54, ry: 22 }, '#B9C4D6', { lw: 3 }) + sh('rect', { x: 330, y: 330, width: 90, height: 24, rx: 6 }, '#FFFFFF', { lw: 2.6, hatch: false })) +
  `<text x="375" y="349" font-family="Gaegu" font-weight="700" font-size="19" fill="${LINE}" text-anchor="middle">탈수기</text>`;

// ── 소품
const earplug = (x, y, s = 1, col = '#FFB36B') => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-10,-22 q10,-10 20,0 l4,22 q-14,10 -28,0z', col)}${ell(0, 14, 12, 8, col, { lw: 2.6 })}${ln('M0,22 q10,30 40,30', 2.6, '#9A93A8')}</g>`);
const reflectBand = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-40,-8 h80 v16 h-80z', '#E8FF7A')}${ln('M-36,0 h72', 3, '#FFFFFF')}</g>`) +
  `<g opacity=".8">${[[-56, -14], [56, -14], [0, -26]].map(([a, b]) => `<path d="M${x + a * s},${y + b * s} l${6 * s},${-10 * s} M${x + a * s},${y + b * s} l${-8 * s},${-6 * s}" stroke="#FFF6C9" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;
const redBowl = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-50,-6 h100 q-6,48 -50,48 q-44,0 -50,-48z', '#FFFFFF')}${path('M-44,-6 q44,-16 88,0', '#B5584A', { lw: 2.4 })}` +
  [[-18, -10], [6, -12], [24, -8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" fill="#FFFFFF" stroke="${LINE}" stroke-width="1.8"/>`).join('') + `</g>`) +
  `<g opacity=".7">${[0, 1, 2].map(i => `<path d="M${x - 16 + i * 16},${y - 30 * s} q-6,-10 0,-20 q6,-10 0,-20" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const ticket = (x, y, s = 1, t = '별빛 구민수영장') => G(`<g transform="translate(${x},${y}) scale(${s}) rotate(-8)">${path('M-60,-30 h120 v20 a10,10 0 0 0 0,20 v20 h-120 v-20 a10,10 0 0 0 0,-20z', '#FFF6C9')}</g>`) +
  `<text x="${x}" y="${y + 6}" font-family="Gaegu" font-weight="700" font-size="${17 * s}" fill="${LINE}" text-anchor="middle" transform="rotate(-8 ${x} ${y})">입장권</text>`;
const shoulderX = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${ell(0, 0, 70, 44, P.skin)}${ln('M-20,-10 l40,20 M20,-10 l-40,20', 5, '#FF8A8A')}</g>`);
// 위에서 본 팔 입수 위치 (가운데 선 넘김 / 어깨 앞)
const entryMap = (cross = true) => bg('#E8F6FB') + pencil(ln('M245,40 V500', 4, '#7FA9BE')) +
  G(ell(245, 330, 60, 120, P.purple) + ell(245, 200, 42, 42, P.purple)) +
  (cross ? G(path('M200,180 Q230,120 262,70', 'none', { lw: 6 }) + path('M290,180 Q260,120 228,70', 'none', { lw: 6 })) + `<circle cx="262" cy="70" r="12" fill="#FF8A8A"/><circle cx="228" cy="70" r="12" fill="#FF8A8A"/>`
    : G(path('M200,180 Q192,120 190,70', 'none', { lw: 6 }) + path('M290,180 Q298,120 300,70', 'none', { lw: 6 })) + `<circle cx="190" cy="70" r="12" fill="${AM}"/><circle cx="300" cy="70" r="12" fill="${AM}"/>`);
const infinity = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M0,0 C-30,-40 -80,-40 -80,0 C-80,40 -30,40 0,0 C30,-40 80,-40 80,0 C80,40 30,40 0,0Z', 'none', { lw: 4 })}</g>`);
const wiper = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-90,40 Q0,-60 90,40', '#CFEFFF', { lw: 3 })}${ln('M0,40 L-60,-10', 6, LINE)}</g>`);

// ── 물루 앱 화면 (200×340 화면 좌표)
const detailIntro2 = (name, followed = false) => poolDetail('소개', name) + aCard(12, 166, 176, 66, '#F3EEFF') +
  `<rect x="22" y="180" width="140" height="8" rx="4" fill="#DCD3F7"/><rect x="22" y="196" width="110" height="8" rx="4" fill="#DCD3F7"/><rect x="22" y="212" width="126" height="8" rx="4" fill="#DCD3F7"/>` +
  aBtn(12, 244, 176, 34, followed ? '팔로우 ✓' : '팔로우', { col: followed ? '#E6FBF8' : AM, tc: followed ? '#0E9F93' : '#fff', size: 13 });
const watchBanner3 = (name = '김태랑', m = '2,000m') => aT(14, 28, '내정보', { size: 15, w: 800 }) + `<circle cx="40" cy="70" r="22" fill="${P.dadHair}"/>` + aT(72, 76, name, { size: 14, w: 800 }) +
  aCard(12, 108, 176, 96, '#E6FBF8') + aT(24, 130, '워치에 있는 수영도', { size: 12, w: 800 }) + aT(24, 148, '💧 물루로 쌓여요', { size: 12, w: 800, col: '#0E9F93' }) +
  aBtn(24, 162, 96, 26, '지금 가져오기', { size: 11, col: AM }) +
  aCard(12, 214, 176, 40, '#FFFFFF') + `<rect x="12" y="214" width="176" height="40" rx="12" fill="none" stroke="${AM}" stroke-width="1.6"/>` + aT(100, 239, `⌚ 오늘 수영 ${m}`, { size: 12.5, col: AP, anchor: 'middle', w: 800 });
const writeScreen2 = (step = 0) => aT(14, 28, '오늘의 수영 기록', { size: 15, w: 800 }) +
  `<rect x="12" y="40" width="80" height="64" rx="8" fill="#BFE6F5"/><circle cx="38" cy="66" r="10" fill="#FF9EB8"/><circle cx="64" cy="66" r="10" fill="${P.purple}"/><path d="M12,84 q20,-8 40,0 t40,0 V104 H12Z" fill="#9ED8EF"/>` +
  `<rect x="100" y="40" width="88" height="64" rx="8" fill="#F7F5FB"/>` + aT(108, 60, '엄마랑', { size: 10.5, w: 600 }) + aT(108, 76, '토요일 수영 🧡', { size: 10.5, w: 600 }) +
  aCard(12, 114, 176, 26, step ? '#E6FBF8' : '#F7F5FB') + `<rect x="22" y="121" width="12" height="12" rx="3" fill="${step ? AM : '#fff'}" stroke="${AM}" stroke-width="1.5"/>` + (step ? `<path d="M24,127 l3,3 l5,-6" stroke="#fff" stroke-width="2" fill="none"/>` : '') +
  aT(40, 132, '수영 기록 함께 남기기', { size: 11, w: 800 }) +
  (step ? row(146, '레인 길이', '25m', { size: 10.5 }) + row(180, '왕복 수', '16', { size: 10.5 }) + row(214, '시간', '35분', { size: 10.5 }) : '') +
  aBtn(12, 252, 176, 30, '게시하기', { size: 13, col: step === 2 ? AM : AP });
const feedOwn = () => aCard(10, 12, 180, 196, '#FFFFFF') + `<rect x="10" y="12" width="180" height="196" rx="12" fill="none" stroke="#E5E0F2" stroke-width="1.5"/>` +
  `<circle cx="30" cy="34" r="11" fill="${P.purple}"/>` + aT(48, 32, '김물루', { size: 12 }) + aT(48, 47, '오늘의 수영 기록', { size: 9.5, col: '#9A93A8', w: 600 }) +
  `<rect x="20" y="56" width="160" height="70" rx="8" fill="#BFE6F5"/><circle cx="76" cy="88" r="13" fill="#FF9EB8"/><circle cx="110" cy="88" r="13" fill="${P.purple}"/><path d="M20,110 q20,-8 40,0 t40,0 t40,0 t40,0 V126 H20Z" fill="#9ED8EF"/>` +
  aT(20, 144, '엄마랑 토요일 수영 🧡', { size: 10.5, w: 700 }) + aT(20, 164, '25m × 왕복 16 · 800m · 35분', { size: 10.5, col: AP }) +
  aT(20, 190, '🌊 응원하기   💬 댓글', { size: 10.5, col: '#9A93A8', w: 600 });
const certPhoto = (name = '별빛 구민수영장') => `<rect width="200" height="304" fill="#F6F4FA"/>` + aT(14, 28, '인증하기', { size: 15, w: 800 }) + aT(14, 48, name, { size: 10.5, col: '#8A8098', w: 600 }) +
  row(60, '📍 GPS', '확인 ✓', { col: '#E6FBF8', rc: '#0E9F93' }) +
  aCard(12, 100, 176, 120, '#FFFFFF') + `<rect x="12" y="100" width="176" height="120" rx="12" fill="none" stroke="${AP}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  `<g transform="translate(100,160) rotate(-8)"><path d="M-50,-24 h100 v16 a8,8 0 0 0 0,16 v16 h-100 v-16 a8,8 0 0 0 0,-16z" fill="#FFF6C9" stroke="${LINE}" stroke-width="2"/></g>` + aT(100, 166, '입장권 사진', { size: 12, anchor: 'middle', w: 800 }) +
  aBtn(12, 236, 176, 32, '인증하기', { col: AM, size: 13 });
const swimfood3 = (added = false) => `<rect width="200" height="96" fill="#BFE6F5"/><path d="M0,70 q25,-10 50,0 t50,0 t50,0 t50,0 V96 H0Z" fill="#9ED8EF"/>` +
  aT(14, 120, '해오름 수영장', { size: 15, w: 800 }) + aT(14, 146, '소개', { size: 12.5, col: '#B9B2C8', w: 600 }) + aT(66, 146, '커뮤니티', { size: 12.5, w: 800 }) + `<rect x="66" y="152" width="50" height="3" rx="1.5" fill="${AP}"/>` +
  aT(14, 178, '🍜 스윔푸드', { size: 13, w: 800 }) +
  (added ? row(188, '🥣 골목 팥죽집', 'NEW', { size: 11, col: '#E6FBF8', rc: '#0E9F93' }) + row(222, '🍲 할매 국밥', '도보 4분', { size: 11 })
    : row(188, '🍲 할매 국밥', '도보 4분', { size: 11 }) + row(222, '🍞 토스트 가게', '도보 2분', { size: 11 })) +
  aBtn(12, 258, 176, 30, '스윔푸드 등록하기', { size: 12.5 });
const lounge3 = (who = '윤슬') => aT(14, 28, '새벽물결', { size: 15, w: 800 }) +
  aCard(12, 40, 176, 40, '#FFF0EC') + aT(100, 65, '우리 크루 활동 온도 36°C', { size: 12, col: '#E07A5F', anchor: 'middle', w: 800 }) +
  aCard(12, 90, 176, 52, '#FFF6E0') + aT(22, 110, '📌 공지', { size: 12, w: 800 }) + aT(22, 130, `${who} 가입 환영! 🎉`, { size: 11, w: 600 }) +
  aCard(12, 150, 176, 52, '#E6FBF8') + aT(22, 170, '📅 일정', { size: 12, w: 800 }) + aT(22, 190, '토 AM 6:30 함께 수영', { size: 11, w: 600 }) +
  [0, 1, 2, 3, 4].map(i => `<circle cx="${36 + i * 30}" cy="232" r="12" fill="${[P.purple, P.pink, '#FF9EB8', P.mint, P.teaHair][i]}" stroke="#fff" stroke-width="2"/>`).join('');
const myInfoWallet = () => aT(14, 28, '내정보', { size: 15, w: 800 }) + `<circle cx="100" cy="88" r="38" fill="#F3EEFF"/>` + avatarFig(100, 84, .62) +
  aT(100, 152, '김물루', { size: 14, anchor: 'middle', w: 800 }) +
  aBtn(12, 168, 176, 32, '물루 지갑', { size: 13 }) + aBtn(12, 208, 176, 30, '내 한 해 기록', { col: '#F3EEFF', tc: AP, size: 12 }) + aBtn(12, 246, 176, 30, '꾸미기', { col: '#F3EEFF', tc: AP, size: 12 });

module.exports = { ...L, tag, tFloor, restroom, nightStreet, spinRoom, earplug, reflectBand, redBowl, ticket, shoulderX, entryMap, infinity, wiper,
  detailIntro2, watchBanner3, writeScreen2, feedOwn, certPhoto, swimfood3, lounge3, myInfoWallet };
