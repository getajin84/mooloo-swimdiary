// EP.202~222 (2026-12 말~2027-01 첫째 주 게시분) 공용 로컬 소품·앱 화면
const L = require('./w52_lib');
const { P, LINE, sh, path, ell, ln, pencil, bg, G, AP, AM, aT, aBtn, aCard, PW, PH, row, miniMap } = L;

// ── 소품
// 안경 (벤치 위 / 손에 든)
const glasses = (x, y, s = 1, r = 0) => G(`<g transform="translate(${x},${y}) scale(${s}) rotate(${r})">${ell(-22, 0, 18, 14, '#EAF6FF', { lw: 3.4, hatch: false })}${ell(22, 0, 18, 14, '#EAF6FF', { lw: 3.4, hatch: false })}${ln('M-4,0 Q0,-6 4,0', 3)}${ln('M-40,-4 L-58,-10 M40,-4 L58,-10', 3)}</g>`);
// 안경 케이스
const glassCase = (x, y, s = 1, open = false) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-46,0 Q-46,24 0,24 Q46,24 46,0 Z', '#B9A6F5')}${open ? path('M-46,0 Q-46,-30 0,-34 Q46,-30 46,0', '#CFC2FA') : path('M-46,0 Q-46,-20 0,-20 Q46,-20 46,0', '#CFC2FA')}</g>`);
// 벤치
const bench = (y = 380) => pencil(sh('rect', { x: 40, y, width: 410, height: 22, rx: 6 }, '#E7C9A6', { lw: 3 }) + ln(`M80,${y + 22} V${y + 70} M410,${y + 22} V${y + 70}`, 6, '#B9956F'));
// 머리끈·떡국 그릇·호텔 수영장 창
const ricecake = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-60,-6 Q-56,46 0,48 Q56,46 60,-6Z', '#FFFFFF')}${ell(0, -6, 60, 14, '#F7EFD9', { lw: 3 })}${[[-26, -8], [0, -10], [24, -6], [-10, -2], [14, -2]].map(([a, b]) => ell(a, b, 11, 6, '#FFFFFF', { lw: 2, hatch: false })).join('')}${ln('M-30,-12 l8,-4 M6,-14 l10,2', 3, '#E0B44C')}</g>`);
const steamUp = (x, y) => G(ln(`M${x - 16},${y} q-8,-16 0,-30 t0,-30 M${x + 14},${y} q-8,-16 0,-30 t0,-30`, 3, '#C9C2D8'));
// 엄지발가락 두 발 (위에서 본 발차기)
const feetTop = (x, y, s = 1, wide = false) => G(`<g transform="translate(${x},${y}) scale(${s})">` +
  [-1, 1].map(d => `<g transform="translate(${d * (wide ? 70 : 22)},0) rotate(${d * (wide ? 18 : 4)})">${path('M-18,60 Q-24,0 -14,-40 Q0,-56 14,-40 Q24,0 18,60Z', P.skin)}${ell(d * -8, -44, 7, 8, P.skin, { lw: 2.6, hatch: false })}</g>`).join('') + '</g>');
// 손잡이 사다리 (옆에서)
const ladderSide = (x, top = 200, bot = 460) => G(ln(`M${x},${top - 40} Q${x},${top - 70} ${x + 40},${top - 70} M${x + 50},${top - 40} Q${x + 50},${top - 70} ${x + 90},${top - 70}`, 6, '#9AA6B8') +
  ln(`M${x},${top - 40} V${bot} M${x + 50},${top - 40} V${bot}`, 6, '#9AA6B8') + [0, 1, 2, 3].map(i => ln(`M${x},${top + 20 + i * 60} H${x + 50}`, 5, '#9AA6B8')).join(''));
// 핸드폰 알람 화면 (강습 신청)
const alarmCard = (x, y, s = 1, t = '09:00') => G(`<g transform="translate(${x},${y}) scale(${s})">${sh('rect', { x: -70, y: -110, width: 140, height: 220, rx: 18 }, '#FFFFFF', { lw: 3.4, hatch: false })}</g>`) +
  `<text x="${x}" y="${y - 20 * s}" font-family="Gaegu" font-weight="700" font-size="${44 * s}" fill="${LINE}" text-anchor="middle">${t}</text>` +
  `<text x="${x}" y="${y + 26 * s}" font-family="Gaegu" font-weight="700" font-size="${22 * s}" fill="${P.purpleD}" text-anchor="middle">강습 신청!</text>`;
// 수영복 두 벌 빨랫줄
const suitsLine = (y = 140, cols = ['#B9A6F5', '#8FE3D6']) => pencil(ln(`M40,${y} H450`, 3)) + cols.map((c, i) => G(`<g transform="translate(${160 + i * 170},${y + 8})">${path('M-34,0 H34 L26,40 Q40,70 22,96 H-22 Q-40,70 -26,40Z', c)}${ln('M-20,0 V-8 M20,0 V-8', 3)}</g>`)).join('');
// 걷기 레인 표지판
const walkSign = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${sh('rect', { x: -70, y: -40, width: 140, height: 80, rx: 10 }, '#FFF6C9', { lw: 3 })}</g>`) +
  `<text x="${x}" y="${y + 10 * s}" font-family="Gaegu" font-weight="700" font-size="${30 * s}" fill="${LINE}" text-anchor="middle">걷기 레인</text>`;
// 신청 화면 (일반 웹 — 앱 아님)
const signupWeb = (full = false) => bg('#F4F2FA') + pencil(sh('rect', { x: 95, y: 40, width: 300, height: 400, rx: 22 }, '#FFFFFF', { lw: 3.4, hatch: false })) +
  `<text x="245" y="100" font-family="Gaegu" font-weight="700" font-size="30" fill="${LINE}" text-anchor="middle">1월 강습 신청</text>` +
  [0, 1, 2].map(i => pencil(sh('rect', { x: 125, y: 140 + i * 80, width: 240, height: 60, rx: 12 }, i === 1 ? (full ? '#FFE1E1' : '#E6FBF8') : '#F3EEFF', { lw: 2.6, hatch: false })) +
    `<text x="140" y="${178 + i * 80}" font-family="Gaegu" font-weight="700" font-size="24" fill="${LINE}">${['새벽 6시 초급', '저녁 7시 중급', '저녁 8시 상급'][i]}</text>` +
    `<text x="350" y="${178 + i * 80}" font-family="Gaegu" font-weight="700" font-size="22" fill="${i === 1 ? (full ? '#E05A5A' : '#0E9F93') : '#9A93A8'}" text-anchor="end">${i === 1 ? (full ? '마감' : '신청 ✓') : '…'}</text>`).join('');

// ── 물루 앱 화면 (200×340 화면 좌표)
// 피드 — 윤슬의 올해 마지막 수영 글
const feedLast = (on = false, cnt = 23) => aCard(10, 12, 180, 214, '#FFFFFF') + `<rect x="10" y="12" width="180" height="214" rx="12" fill="none" stroke="#E5E0F2" stroke-width="1.5"/>` +
  `<circle cx="30" cy="34" r="11" fill="${P.teaHair}"/>` + aT(48, 32, '윤슬', { size: 12 }) + aT(48, 47, '오늘의 수영 기록', { size: 9.5, col: '#9A93A8', w: 600 }) +
  `<rect x="20" y="56" width="160" height="70" rx="8" fill="#BFE6F5"/><path d="M20,110 q20,-8 40,0 t40,0 t40,0 t40,0 V126 H20Z" fill="#9ED8EF"/>` +
  aT(100, 96, '2026 마지막 물결 🌊', { size: 12, anchor: 'middle', w: 800, col: '#3F6F86' }) +
  aT(20, 146, '올해 수영 끝! 다들 수고했어 💜', { size: 10.5, w: 700 }) + aT(20, 164, '25m × 왕복 20 · 1,000m', { size: 10.5, col: AP }) +
  aBtn(20, 178, 100, 30, '🌊 응원하기', { size: 11.5, col: on ? AM : AP }) + aT(132, 198, `💬 ${cnt}`, { size: 11, col: '#9A93A8', w: 600 });
const feedReply = () => aCard(10, 12, 180, 120, '#FFFFFF') + `<rect x="10" y="12" width="180" height="120" rx="12" fill="none" stroke="#E5E0F2" stroke-width="1.5"/>` +
  aT(20, 36, '💬 댓글', { size: 12, w: 800 }) +
  `<circle cx="30" cy="62" r="9" fill="${P.purple}"/>` + aT(46, 66, '김물루  내년에도 같이 헤엄치자!', { size: 9.5, w: 700 }) +
  `<circle cx="30" cy="94" r="9" fill="${P.teaHair}"/>` + aT(46, 98, '윤슬  당연하지 🌊🌊', { size: 9.5, w: 700 }) +
  aBtn(12, 150, 176, 32, '🌊 응원했어요', { col: AM, size: 12.5 });
// 탐색 — 「수영장 검색」
const searchQ = (q, items, sel = -1) => miniMap() +
  aCard(10, 12, 180, 28, '#FFFFFF') + `<rect x="10" y="12" width="180" height="28" rx="12" fill="none" stroke="${AP}" stroke-width="1.6"/>` + aT(22, 31, `🔍 ${q}`, { size: 12, w: 700 }) +
  aCard(10, 48, 180, 30 + items.length * 28, '#FFFFFF') + aT(20, 66, '수영장 검색', { size: 10, col: '#9A93A8', w: 600 }) +
  items.map((t, i) => `<circle cx="28" cy="${86 + i * 28}" r="7" fill="${i === sel ? AP : AM}"/>` + aT(42, 90 + i * 28, t, { size: 11.5, w: i === sel ? 800 : 600 })).join('');
// ＋ → 「오늘의 수영 기록」 (새해 첫 강습)
const writeNew = (step = 0) => aT(14, 28, '오늘의 수영 기록', { size: 15, w: 800 }) +
  `<rect x="12" y="40" width="80" height="64" rx="8" fill="#BFE6F5"/><circle cx="52" cy="64" r="11" fill="${P.purple}"/><path d="M12,84 q20,-8 40,0 t40,0 V104 H12Z" fill="#9ED8EF"/>` +
  `<rect x="100" y="40" width="88" height="64" rx="8" fill="#F7F5FB"/>` + aT(108, 60, '새해 첫 강습', { size: 10.5, w: 600 }) + aT(108, 76, '중급반 입성 🎍', { size: 10.5, w: 600 }) +
  aCard(12, 114, 176, 26, step ? '#E6FBF8' : '#F7F5FB') + `<rect x="22" y="121" width="12" height="12" rx="3" fill="${step ? AM : '#fff'}" stroke="${AM}" stroke-width="1.5"/>` + (step ? `<path d="M24,127 l3,3 l5,-6" stroke="#fff" stroke-width="2" fill="none"/>` : '') +
  aT(40, 132, '수영 기록 함께 남기기', { size: 11, w: 800 }) +
  (step ? row(146, '레인 길이', '25m', { size: 10.5 }) + row(180, '왕복 수', '24', { size: 10.5 }) + row(214, '시간', '50분', { size: 10.5 }) : '') +
  aBtn(12, 252, 176, 30, '게시하기', { size: 13, col: step === 2 ? AM : AP });
// 내정보 배너 — 물루의 워치 (지금 가져오기 전/후)
const watchMulu = (done = false) => aT(14, 28, '내정보', { size: 15, w: 800 }) + `<circle cx="40" cy="70" r="22" fill="${P.purple}"/>` + aT(72, 76, '김물루', { size: 14, w: 800 }) +
  aCard(12, 108, 176, 96, '#E6FBF8') + aT(24, 130, '워치에 있는 수영도', { size: 12, w: 800 }) + aT(24, 148, '💧 물루로 쌓여요', { size: 12, w: 800, col: '#0E9F93' }) +
  aBtn(84, 162, 96, 26, '지금 가져오기', { size: 11, col: done ? '#0E9F93' : AM }) +
  (done ? aCard(12, 214, 176, 40, '#FFFFFF') + `<rect x="12" y="214" width="176" height="40" rx="12" fill="none" stroke="${AM}" stroke-width="1.6"/>` + aT(100, 239, '⌚ 새 수영 1개 · 1,200m', { size: 12, col: AP, anchor: 'middle', w: 800 })
    : aT(100, 239, '오늘 수영이 안 보여요…?', { size: 11, col: '#9A93A8', anchor: 'middle', w: 600 }));
// 우리 동네 도장 진행
const stampTown = (m = 6, n = 9) => `<rect width="200" height="304" fill="#F1FBF9"/>` + aT(100, 36, '첫 방문!', { size: 18, col: AP, anchor: 'middle', w: 800 }) +
  aCard(12, 50, 176, 36, '#FFFFFF') + aT(100, 74, '+50💧 도장 보상', { size: 13, col: '#0E9F93', anchor: 'middle', w: 800 }) +
  [...Array(n)].map((_, i) => `<circle cx="${46 + (i % 3) * 54}" cy="${118 + Math.floor(i / 3) * 46}" r="17" fill="${i < m ? AM : '#E3E0EA'}"/>` + (i < m ? `<path d="M${38 + (i % 3) * 54},${118 + Math.floor(i / 3) * 46} l6,6 l10,-11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` : '')).join('') +
  aT(100, 270, `우리 동네 ${n}곳 중 ${m}곳 도장`, { size: 12, anchor: 'middle', w: 800 });
// 스윔푸드 — 떡국집
const swimfoodNY = (added = false) => `<rect width="200" height="96" fill="#BFE6F5"/><path d="M0,70 q25,-10 50,0 t50,0 t50,0 t50,0 V96 H0Z" fill="#9ED8EF"/>` +
  aT(14, 120, '해오름 수영장', { size: 15, w: 800 }) + aT(14, 146, '소개', { size: 12.5, col: '#B9B2C8', w: 600 }) + aT(66, 146, '커뮤니티', { size: 12.5, w: 800 }) + `<rect x="66" y="152" width="50" height="3" rx="1.5" fill="${AP}"/>` +
  aT(14, 178, '🍜 스윔푸드', { size: 13, w: 800 }) +
  (added ? row(188, '🥣 정월 떡국집', 'NEW', { size: 11, col: '#E6FBF8', rc: '#0E9F93' }) + row(222, '🥣 골목 팥죽집', '도보 3분', { size: 11 })
    : row(188, '🥣 골목 팥죽집', '도보 3분', { size: 11 }) + row(222, '🍲 할매 국밥', '도보 4분', { size: 11 })) +
  aBtn(12, 258, 176, 30, '스윔푸드 등록하기', { size: 12.5 });
// 크루 라운지 — 📅 일정 (새해 첫 함께 수영)
const loungeNY = (joined = false) => aT(14, 28, '새벽물결', { size: 15, w: 800 }) +
  aCard(12, 40, 176, 40, '#FFF0EC') + aT(100, 65, '우리 크루 활동 온도 31°C', { size: 12, col: '#E07A5F', anchor: 'middle', w: 800 }) +
  aCard(12, 90, 176, 52, '#FFF6E0') + aT(22, 110, '📌 공지', { size: 12, w: 800 }) + aT(22, 130, '새해 복 많이 받아요 🎍', { size: 11, w: 600 }) +
  aCard(12, 150, 176, 72, '#E6FBF8') + aT(22, 170, '📅 일정', { size: 12, w: 800 }) + aT(22, 190, '1/9 토 AM 7:00 새해 첫 수영', { size: 11, w: 600 }) +
  aT(22, 210, joined ? '참여 6명 · 나도 갈게요 ✓' : '참여 5명', { size: 10.5, w: 700, col: joined ? '#0E9F93' : '#8A8098' }) +
  [0, 1, 2, 3, 4, 5].slice(0, joined ? 6 : 5).map(i => `<circle cx="${32 + i * 28}" cy="248" r="11" fill="${[P.pink, '#FF9EB8', P.mint, P.teaHair, P.dadHair, P.purple][i]}" stroke="#fff" stroke-width="2"/>`).join('');

module.exports = { ...L, glasses, glassCase, bench, ricecake, steamUp, feetTop, ladderSide, alarmCard, suitsLine, walkSign, signupWeb,
  feedLast, feedReply, searchQ, writeNew, watchMulu, stampTown, swimfoodNY, loungeNY };
