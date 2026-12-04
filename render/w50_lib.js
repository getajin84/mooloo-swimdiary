// EP.139~159 (2026-12 둘째 주 게시분) 공용 로컬 소품·배경·앱 화면
const L = require('./w49_lib');
const { P, LINE, sh, path, ell, ln, pencil, bg, tiles, water, rope, G, AP, AM, aT, aBtn, aCard, PW, PH, row, miniMap, tabTop, avatarFig, PROPS } = L;

// ── 배경
const cafe = () => bg('#FFF3E8') + pencil(sh('rect', { x: 30, y: 50, width: 180, height: 140, rx: 10 }, '#DCEBFF', { lw: 3.4, hatch: false }) + ln('M120,50 V190 M30,120 H210', 3, '#B9C9E6') +
  sh('rect', { x: -10, y: 400, width: PW + 20, height: 26 }, '#C99B73', { lw: 3.4 }) + sh('rect', { x: -10, y: 426, width: PW + 20, height: 130 }, '#EAD7C2', { lw: 3.4 }));
const ladderPool = (top = 260) => tiles(P.paper, '#F1DECF', 46, 0, top) + water(top) +
  G(ln(`M330,${top - 130} V${top + 120} M390,${top - 130} V${top + 120}`, 7, '#B9B6C6') + ln(`M330,${top - 130} q30,-40 60,0`, 7, '#B9B6C6') + [0, 1, 2, 3].map(i => ln(`M330,${top - 80 + i * 50} H390`, 6, '#C9C6D6')).join(''));

// ── 소품
const whistle = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-30,-14 h40 q20,0 20,20 q0,20 -20,20 h-14 q-26,0 -26,-26z', P.yellow)}${path('M10,-14 h24 v12 h-24z', P.yellow, { lw: 2.6 })}${ell(-8, 8, 7, 7, '#FFFFFF', { lw: 2.2, hatch: false })}</g>`);
const giftBox = (x, y, s = 1, col = '#FF9EB8') => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-50,-20 h100 v70 h-100z', col)}${path('M-56,-40 h112 v22 h-112z', col)}${path('M-8,-40 h16 v90 h-16z', P.yellow, { lw: 2.6 })}${path('M0,-40 q-30,-30 -36,-6 q8,10 36,6z M0,-40 q30,-30 36,-6 q-8,10 -36,6z', P.yellow, { lw: 2.6 })}</g>`);
const tree = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M0,-120 L60,-20 H30 L74,60 H-74 L-30,-20 H-60Z', '#8ED1A5')}${path('M-12,60 h24 v30 h-24z', '#C99B73', { lw: 2.6 })}</g>`) +
  `<g transform="translate(${x},${y}) scale(${s})">${[[-20, -40, '#FF8A8A'], [24, -10, P.yellow], [-30, 30, AM], [30, 40, '#FF9EB8'], [0, 10, P.purple]].map(([a, b, c]) => `<circle cx="${a}" cy="${b}" r="8" fill="${c}" stroke="${LINE}" stroke-width="2"/>`).join('')}<path d="M0,-136 l6,12 h13 l-10,8 l4,13 l-13,-8 l-13,8 l4,-13 l-10,-8 h13z" fill="${P.yellow}" stroke="${LINE}" stroke-width="2"/></g>`;
const basket = (x, y, s = 1, n = 3) => G(`<g transform="translate(${x},${y}) scale(${s})">${[...Array(n)].map((_, i) => path(`M${-50 + i * 34},-70 h30 q6,0 6,8 v60 h-42 v-60 q0,-8 6,-8z`, [AM, P.yellow, '#FF9EB8', '#7FC9EC'][i % 4], { lw: 2.6 })).join('')}${path('M-70,-20 h140 l-10,70 h-120z', '#C9B8E8', { lw: 3 })}${ln('M-64,0 h128 M-62,24 h124', 2.6, '#FFFFFF')}</g>`);
const thermoBig = (x, y, s = 1, lv = .25) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-12,-80 q0,-12 12,-12 q12,0 12,12 v90 a22,22 0 1 1 -24,0z', '#FFFFFF')}${path(`M-5,${10 - 90 * lv} h10 v26 h-10z`, '#7FC9EC', { lw: 0, hatch: false })}${ell(0, 30, 14, 14, '#7FC9EC', { lw: 2.4, hatch: false })}</g>`);
const snowflakes = () => `<g opacity=".9">${[...Array(14)].map((_, i) => `<circle cx="${(i * 67) % 470 + 10}" cy="${(i * 53) % 380 + 10}" r="${2.5 + i % 3}" fill="#fff"/>`).join('')}</g>`;
const ankle = (x, y, s = 1, flex = false) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-18,-90 h36 v70 q0,8 4,12 ' + (flex ? 'l60,40 q8,8 0,14 l-8,4 q-8,2 -16,-4 l-58,-30 q-18,-10 -18,-26z' : 'l40,8 q14,4 12,16 q-2,10 -14,10 h-52 q-10,0 -10,-12 v-14z'), P.skin)}</g>`);
const handShape = (x, y, s = 1, good = true) => G(`<g transform="translate(${x},${y}) scale(${s})">${good
  ? path('M-30,50 v-60 q0,-8 7,-8 q7,0 7,8 v-30 q0,-8 7,-8 q7,0 7,8 v-4 q0,-8 7,-8 q7,0 7,8 v6 q0,-8 7,-8 q7,0 7,8 v78 q0,22 -28,22 q-28,0 -28,-22z', P.skin)
  : path('M-46,50 v-50 l-14,-30 q-4,-8 4,-10 q8,-2 12,6 l8,16 v-40 l-6,-30 q-2,-8 6,-8 q8,0 10,8 l6,28 l4,-40 q0,-8 8,-8 q8,0 8,8 l-2,40 l12,-30 q4,-8 10,-4 q8,4 4,12 l-12,32 l18,-16 q6,-6 12,0 q4,6 -2,12 l-20,22 v50 q0,22 -32,22 q-32,0 -32,-22z', P.skin)}</g>`);
const mascCap = (x, y, s = 1, col = AM) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-50,10 Q-50,-50 0,-52 Q50,-50 50,10 Q0,-6 -50,10Z', col)}</g>`) + `<text x="${x}" y="${y - 8 * s}" font-family="Gaegu" font-weight="700" font-size="${18 * s}" fill="#fff" text-anchor="middle">mooloo</text>`;

// ── 물루 앱 화면 (200×340 화면 좌표)
// 「수영 기록 등록」 — 🏊 간편
const recordQuick = (filled = false) => aT(14, 28, '수영 기록 등록', { size: 15, w: 800 }) +
  aBtn(12, 46, 84, 30, '🏊 간편', { size: 12 }) + aBtn(104, 46, 84, 30, '✏️ 상세', { col: '#F3EEFF', tc: AP, size: 12 }) +
  row(92, '레인 길이', '25m') + row(130, '왕복 수', filled ? '20' : '—', { rc: filled ? AP : '#C9C2D8' }) + row(168, '시간', filled ? '35분' : '—', { rc: filled ? AP : '#C9C2D8' }) +
  aBtn(12, 222, 176, 34, '✓', { size: 16, col: filled ? AP : '#DCD3F7' });
const recordDone3 = () => `<rect width="200" height="304" fill="#F1FBF9"/>` + aT(100, 34, '기록 완료', { size: 16, anchor: 'middle', w: 800 }) +
  aT(100, 78, '1,000m', { size: 30, col: AP, anchor: 'middle', w: 800 }) + aT(100, 100, '페이스 3\'30"/100m', { size: 12, col: '#8A8098', anchor: 'middle', w: 700 }) +
  aCard(12, 118, 176, 40, '#FFFFFF') + aT(100, 143, '이전보다 11% 더 멀리', { size: 13, col: '#0E9F93', anchor: 'middle', w: 800 }) +
  aCard(12, 168, 176, 40, '#FFFFFF') + aT(100, 193, '해오름 수영장 전체 23위', { size: 12, col: AP, anchor: 'middle', w: 800 });
// 챌린지 탭 — 이달의 챌린지 「참가하기」
const chalMonth = (joined = false) => aT(14, 28, '챌린지', { size: 15, w: 800 }) +
  aCard(12, 44, 176, 54, '#E6FBF8') + aT(24, 66, '🌱 오늘의 미션', { size: 12.5, w: 800 }) + `<rect x="24" y="76" width="130" height="8" rx="4" fill="#A6E9DF"/>` +
  aCard(12, 108, 176, 156, '#F3EEFF') + (joined ? `<rect x="12" y="108" width="176" height="156" rx="12" fill="none" stroke="${AM}" stroke-width="2"/>` : '') +
  aT(24, 130, '이달의 챌린지', { size: 13, w: 800 }) + aT(24, 150, '12월 · 8번 물에 들어가기', { size: 11, col: '#8A8098', w: 700 }) +
  `<circle cx="100" cy="186" r="20" fill="#FFFFFF"/>` + aT(100, 194, '❄️', { size: 20, anchor: 'middle' }) +
  (joined ? `<rect x="24" y="222" width="152" height="10" rx="5" fill="#E5E0F2"/><rect x="24" y="222" width="19" height="10" rx="5" fill="${AM}"/>` + aT(176, 250, '1 / 8', { size: 11, col: '#0E9F93', anchor: 'end', w: 800 })
    : aBtn(24, 220, 152, 32, '참가하기', { size: 13 }));
// 크루 탭 → 「랭킹」 — 🚀신기록
const crewRank3 = (hi = false) => tabTop(['크루', '랭킹'], 1) +
  aT(14, 62, '🌊거리 📅빈도 🔥일관성', { size: 11, w: 700, col: '#8A8098' }) + aT(14, 80, '⚡속도 🌎탐험 ', { size: 11, w: 700, col: '#8A8098' }) +
  `<rect x="96" y="67" width="64" height="18" rx="9" fill="${AP}"/>` + aT(128, 80, '🚀신기록', { size: 11, w: 800, col: '#fff', anchor: 'middle' }) +
  [['윤슬', '쾌속파'], ['김물루', hi ? '신기록러' : '꾸준왕'], ['엄마', '개근왕']].map(([n, t], i) => row(96 + i * 40, n, t, { col: i === 1 && hi ? '#E6FBF8' : '#F3EEFF', rc: i === 1 && hi ? '#0E9F93' : AP })).join('');
// 탐색 상단 🏰 → 「🌊 우리가 차지한 수영장」
const siegeOurs = () => `<rect width="200" height="304" fill="#F6F4FA"/>` + aT(14, 28, '🏰 점령전 모드', { size: 14, w: 800 }) +
  aT(14, 62, '🌊 우리가 차지한 수영장', { size: 12, w: 800 }) +
  row(70, '해오름 수영장', '물빛 ●', { col: '#E6FBF8', rc: '#0E9F93' }) + row(106, '구름다리 수영장', '물빛 ●', { col: '#E6FBF8', rc: '#0E9F93' }) +
  `<rect x="12" y="142" width="176" height="30" rx="12" fill="#E6FBF8" stroke="${AP}" stroke-width="2"/>` + aT(22, 162, '바다동 구민수영장', { size: 11.5, w: 700 }) + aT(178, 162, 'NEW', { size: 11.5, col: AP, anchor: 'end', w: 800 });
const siegeMap3 = (won = false) => {
  const pin = (x, y, col) => `<circle cx="${x}" cy="${y - 4}" r="26" fill="${col}" opacity=".28"/><path d="M${x},${y + 12} q-12,-14 -12,-22 a12,12 0 1 1 24,0 q0,8 -12,22z" fill="${col}" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y - 10}" r="4" fill="#fff"/>`;
  return miniMap() + aCard(10, 12, 180, 30, '#FFFFFF') + aT(100, 32, '🏰 점령전 모드', { size: 12, anchor: 'middle', w: 800, col: AP }) +
    pin(60, 100, AM) + pin(150, 90, AM) + pin(110, 200, won ? AM : '#C9C2D8') + `<circle cx="80" cy="150" r="7" fill="#3B82F6" stroke="#fff" stroke-width="3"/>`;
};
// 크루 탭 → 「🏊 수모임 둘러보기」 → 「함께 수영해요 🏊」
const crewTab3 = () => tabTop(['크루', '랭킹'], 0) + aCard(12, 52, 176, 56, '#F3EEFF') + aT(24, 76, '새벽물결 🌅', { size: 13 }) + aT(24, 96, '이번 주는 다들 야근…', { size: 10.5, col: '#8A8098', w: 600 }) +
  aBtn(12, 124, 176, 34, '🏊 수모임 둘러보기', { size: 13 }) + aBtn(12, 168, 176, 32, '모임 만들기', { col: '#F3EEFF', tc: AP, size: 13 });
const meetList3 = (hi = 0) => aT(14, 28, '함께 수영해요 🏊', { size: 15, w: 800 }) +
  [['일요일 아침 천천히 1km', '해오름 수영장 · AM 9:00'], ['평영 같이 연습해요', '구름다리 수영장 · PM 8:00']].map(([a, b], i) => aCard(12, 48 + i * 82, 176, 72, i === hi ? '#E6FBF8' : '#F3EEFF') + (i === hi ? `<rect x="12" y="${48 + i * 82}" width="176" height="72" rx="12" fill="none" stroke="${AM}" stroke-width="2"/>` : '') +
    aT(24, 72 + i * 82, a, { size: 12 }) + aT(24, 92 + i * 82, b, { size: 10, col: '#8A8098', w: 600 }) + `<circle cx="34" cy="${106 + i * 82}" r="6" fill="#FFC4D6"/><circle cx="46" cy="${106 + i * 82}" r="6" fill="${AM}"/><circle cx="58" cy="${106 + i * 82}" r="6" fill="#B9A9F0"/>`).join('');
// 내정보 → 「꾸미기」 — 수모 색 맞추기
const avatarCap = (x, y, s, col) => avatarFig(x, y, s) + `<g transform="translate(${x},${y}) scale(${s})"><path d="M-32,-6 Q-32,-48 0,-50 Q32,-48 32,-6 Q0,-20 -32,-6Z" fill="${col}" stroke="${LINE}" stroke-width="2"/><path d="M-26,-30 q26,-12 52,0" stroke="#fff" stroke-width="3" fill="none"/></g>`;
const myInfo3 = (hi = 1) => aT(14, 28, '내정보', { size: 15, w: 800 }) + `<circle cx="100" cy="92" r="42" fill="#F3EEFF"/>` + avatarFig(100, 88, .7) +
  aT(100, 166, '김물루', { size: 14, anchor: 'middle', w: 800 }) +
  aBtn(12, 180, 176, 32, '내 한 해 기록', { col: hi === 0 ? AP : '#F3EEFF', tc: hi === 0 ? '#fff' : AP, size: 13 }) + aBtn(12, 220, 176, 32, '꾸미기', { col: hi === 1 ? AP : '#F3EEFF', tc: hi === 1 ? '#fff' : AP, size: 13 });
const decoCap = (col = null) => aT(14, 28, '꾸미기', { size: 15, w: 800 }) +
  `<rect x="12" y="40" width="176" height="150" rx="14" fill="#EAF6FF"/>` + (col ? avatarCap(100, 112, 1.25, col) : avatarFig(100, 112, 1.25)) +
  ['#7FC9EC', AM, '#FF9EB8', P.yellow].map((c, i) => `<rect x="${16 + i * 44}" y="202" width="36" height="36" rx="10" fill="#F3EEFF" stroke="${col === c ? AP : '#E5E0F2'}" stroke-width="${col === c ? 3 : 2}"/><path d="M${22 + i * 44},228 Q${22 + i * 44},208 ${34 + i * 44},208 Q${46 + i * 44},208 ${46 + i * 44},228Z" fill="${c}"/>`).join('');
// 내정보 → 「내 한 해 기록」
const yearRec3 = (name = '김물루', days = '142일', km = '168km', place = '해오름') => `<rect width="200" height="304" fill="#F6F4FA"/>` + aT(100, 32, '내 한 해 기록', { size: 15, anchor: 'middle', w: 800 }) +
  aT(100, 58, `2026 · ${name}`, { size: 12, anchor: 'middle', col: '#8A8098', w: 700 }) +
  aCard(12, 70, 176, 66, '#FFFFFF') + aT(100, 114, days, { size: 30, col: AP, anchor: 'middle', w: 800 }) +
  row(146, '수영한 거리', km, { col: '#E6FBF8', rc: '#0E9F93' }) + row(184, '가장 많이 간 곳', place, { col: '#FFFFFF' });

module.exports = { ...L, cafe, ladderPool, whistle, giftBox, tree, basket, thermoBig, snowflakes, ankle, handShape, mascCap,
  recordQuick, recordDone3, chalMonth, crewRank3, siegeOurs, siegeMap3, crewTab3, meetList3, myInfo3, decoCap, avatarCap, yearRec3 };
