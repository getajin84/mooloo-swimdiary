// EP.181~201 (2026-12 넷째 주 게시분) 공용 로컬 소품·배경·앱 화면
const L = require('./w51_lib');
const { P, LINE, sh, path, ell, ln, pencil, bg, tiles, water, rope, G, AP, AM, aT, aBtn, aCard, PW, PH, row, tabTop, pool } = L;

// ── 배경
// 위에서 본 레인 — 한 방향으로 도는 화살표
const laneTop = (dots = 3) => bg('#BFE6F5') + `<rect x="0" y="0" width="${PW}" height="60" fill="#F1DECF"/>` +
  `<rect x="0" y="${PH - 60}" width="${PW}" height="60" fill="#F1DECF"/>` +
  [80, 410].map(x => `<g>${[...Array(12)].map((_, i) => `<circle cx="${x}" cy="${80 + i * 34}" r="11" fill="${i % 2 ? '#fff' : P.purple}" stroke="${LINE}" stroke-width="2"/>`).join('')}</g>`).join('') +
  `<rect x="235" y="80" width="20" height="380" fill="#3F6F86" opacity=".5"/>` +
  G(path('M310,430 V130 Q310,100 280,100 H210 Q180,100 180,130 V430', 'none', { lw: 5 }) + path('M300,150 l10,-20 l10,20', 'none', { lw: 5 }) + path('M170,410 l10,20 l10,-20', 'none', { lw: 5 })) +
  [...Array(dots)].map((_, i) => `<circle cx="${i % 2 ? 180 : 310}" cy="${180 + i * 90}" r="16" fill="${['#FF9EB8', P.purple, P.mint, '#FFD27A'][i % 4]}" stroke="${LINE}" stroke-width="2.4"/>`).join('');
// 깊은 바닥 단면
const deepSide = () => bg('#6FC3E6') + `<rect x="0" y="0" width="${PW}" height="70" fill="#F1DECF"/>` + `<path d="M0,70 q31,-10 62,0 t62,0 t62,0 t62,0 t62,0 t62,0 t62,0 t62,0" fill="none" stroke="#fff" stroke-width="4"/>` +
  tiles('#5BB0D6', '#4FA2C8', 46, 480, PH) + `<text x="440" y="120" font-family="Gaegu" font-weight="700" font-size="26" fill="#fff" text-anchor="middle">1.8m</text>`;

// ── 소품
const ear = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-10,-50 Q40,-56 40,-6 Q40,26 14,34 Q4,38 4,52 Q-20,54 -22,30 Q-34,-40 -10,-50Z', P.skin)}${path('M0,-28 Q22,-30 22,-6 Q22,8 8,12', 'none', { lw: 3 })}</g>`);
const fist = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-34,-26 q0,-14 14,-14 h40 q16,0 16,16 v40 q0,24 -26,24 h-20 q-24,0 -24,-24z', P.skin)}${ln('M-20,-40 v24 M0,-40 v24 M20,-40 v24', 2.6)}${path('M-34,0 q-12,0 -12,-12 q0,-10 12,-10', P.skin, { lw: 2.6 })}</g>`);
const rxGoggles = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${ln('M-44,0 Q0,24 44,0', 5, P.purpleD)}${ell(-16, 0, 15, 12, '#D7F2FF', { lw: 4, hatch: false })}${ell(16, 0, 15, 12, '#D7F2FF', { lw: 4, hatch: false })}</g>`) +
  `<text x="${x - 16 * s}" y="${y + 5 * s}" font-family="Pretendard" font-weight="800" font-size="${10 * s}" fill="${AP}" text-anchor="middle">-3.0</text><text x="${x + 16 * s}" y="${y + 5 * s}" font-family="Pretendard" font-weight="800" font-size="${10 * s}" fill="${AP}" text-anchor="middle">-3.0</text>`;
const frozenTowel = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})">${path('M-60,-30 h120 l-6,64 h-108z', '#CFEFFF')}${ln('M-50,-10 h100 M-48,14 h96', 3, '#fff')}${path('M-40,34 l6,18 l6,-18 M10,34 l6,22 l6,-22', '#E8F8FF', { lw: 2.4 })}</g>`);
const wristRing = (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="none" stroke="${AM}" stroke-width="4" stroke-dasharray="6 5"/>`;

// ── 물루 앱 화면 (200×340 화면 좌표)
const recordDetail3 = (lane = '25m', laps = '20', time = '42분') => aT(14, 28, '수영 기록 등록', { size: 15, w: 800 }) +
  aBtn(12, 46, 84, 30, '🏊 간편', { col: '#F3EEFF', tc: AP, size: 12 }) + aBtn(104, 46, 84, 30, '✏️ 상세', { size: 12 }) +
  row(90, '레인 길이', lane) + row(126, '왕복 수', laps) + row(162, '시간', time) + row(198, '영법', '자유형·평영', { rc: '#0E9F93' }) +
  aBtn(12, 244, 176, 34, '✓', { size: 16 });
const recordDone4 = (m = '1,000m', pace = '4\'12"/100m', pct = 25, pool = '해오름 수영장', rank = 57) => `<rect width="200" height="304" fill="#F1FBF9"/>` + aT(100, 34, '기록 완료', { size: 16, anchor: 'middle', w: 800 }) +
  aT(100, 78, m, { size: 30, col: AP, anchor: 'middle', w: 800 }) + aT(100, 100, `페이스 ${pace}`, { size: 12, col: '#8A8098', anchor: 'middle', w: 700 }) +
  aCard(12, 118, 176, 40, '#FFFFFF') + aT(100, 143, `이전보다 ${pct}% 더 멀리`, { size: 13, col: '#0E9F93', anchor: 'middle', w: 800 }) +
  aCard(12, 168, 176, 40, '#FFFFFF') + aT(100, 193, `${pool} 전체 ${rank}위`, { size: 12, col: AP, anchor: 'middle', w: 800 });
const missionScreen = (done = false) => aT(14, 28, '챌린지', { size: 15, w: 800 }) +
  aCard(12, 44, 176, 132, done ? '#E6FBF8' : '#F3FBF9') + `<rect x="12" y="44" width="176" height="132" rx="12" fill="none" stroke="${AM}" stroke-width="2"/>` +
  aT(24, 68, '🌱 오늘의 미션', { size: 13, w: 800 }) + aT(24, 96, '오늘 200m 헤엄치기', { size: 13, w: 700 }) +
  `<rect x="24" y="112" width="152" height="10" rx="5" fill="#D6F3EE"/><rect x="24" y="112" width="${done ? 152 : 20}" height="10" rx="5" fill="${AM}"/>` +
  aT(176, 146, done ? '200 / 200m ✓' : '0 / 200m', { size: 11.5, col: '#0E9F93', anchor: 'end', w: 800 }) +
  (done ? aT(100, 168, '+20💧', { size: 13, col: AP, anchor: 'middle', w: 800 }) : '') +
  aCard(12, 188, 176, 70, '#F3EEFF') + aT(24, 212, '이달의 챌린지', { size: 12, w: 800 }) + `<rect x="24" y="226" width="120" height="8" rx="4" fill="#DCD3F7"/>`;
const myRank2 = (strength = false) => tabTop(['챌린지', '랭킹'], 1) +
  aCard(12, 50, 176, 62, '#F3EEFF') + aT(24, 72, '내 수영장 순위', { size: 11, col: '#8A8098', w: 700 }) + aT(24, 98, '해오름 수영장 23위', { size: 13, w: 800 }) +
  aCard(12, 120, 176, 44, '#FFFFFF') + `<rect x="12" y="120" width="176" height="44" rx="12" fill="none" stroke="#E5E0F2" stroke-width="1.5"/>` + aT(100, 148, '전국 상위 21%', { size: 14, col: AP, anchor: 'middle', w: 800 }) +
  (strength ? aCard(12, 174, 176, 92, '#E6FBF8') + `<rect x="12" y="174" width="176" height="92" rx="12" fill="none" stroke="${AM}" stroke-width="2"/>` + aT(24, 196, '내 강점', { size: 12, w: 800 }) +
    aT(100, 230, '🔥 일관성', { size: 20, anchor: 'middle', w: 800, col: '#E07A5F' }) + aT(100, 254, '꾸준왕', { size: 13, anchor: 'middle', w: 800, col: AP })
    : aCard(12, 174, 176, 92, '#F7F5FB') + aT(24, 196, '내 강점', { size: 12, w: 800 }) + aT(100, 238, '?', { size: 24, anchor: 'middle', w: 800, col: '#C9C2D8' }));
const siegeHot3 = (won = false) => `<rect width="200" height="304" fill="#F6F4FA"/>` + aT(14, 28, '🏰 점령전 모드', { size: 14, w: 800 }) +
  aT(14, 62, '🔥 접전 중인 수영장', { size: 12, w: 800 }) +
  (won ? row(70, '구름다리 수영장', '물빛 ●', { col: '#E6FBF8', rc: '#0E9F93' }) : row(70, '구름다리 수영장', '접전', { col: '#FFF0EC', rc: '#E07A5F' })) +
  aT(14, 130, '🌊 우리가 차지한 수영장', { size: 12, w: 800 }) + row(138, '해오름 수영장', '물빛 ●', { col: '#E6FBF8', rc: '#0E9F93' }) +
  (won ? row(172, '구름다리 수영장', 'NEW', { col: '#E6FBF8', rc: AP }) : '');
const meetMake2 = (done = false) => aT(14, 28, '모임 만들기', { size: 15, w: 800 }) +
  row(48, '모임 이름', '올해 마지막 함께 수영', { size: 10 }) + row(86, '수영장', '해오름 수영장', { size: 10.5, rc: '#0E9F93' }) + row(124, '날짜', '토 AM 7:00', { size: 10.5 }) +
  aBtn(12, 212, 176, 34, done ? '완료 ✓' : '모임 만들기', { size: 13, col: done ? AM : AP });
const meetList4 = () => aT(14, 28, '함께 수영해요 🏊', { size: 15, w: 800 }) +
  aCard(12, 48, 176, 80, '#E6FBF8') + `<rect x="12" y="48" width="176" height="80" rx="12" fill="none" stroke="${AM}" stroke-width="2"/>` + aT(24, 72, '올해 마지막 함께 수영', { size: 12 }) + aT(24, 92, '해오름 수영장 · AM 7:00', { size: 10, col: '#8A8098', w: 600 }) +
  [P.purple, P.teaHair, '#FF9EB8', P.dadHair, P.mint].map((c, i) => `<circle cx="${34 + i * 14}" cy="112" r="7" fill="${c}" stroke="#fff" stroke-width="1.5"/>`).join('') +
  aCard(12, 138, 176, 70, '#F3EEFF') + aT(24, 162, '평영 같이 연습해요', { size: 12 }) + aT(24, 182, '구름다리 수영장 · PM 8:00', { size: 10, col: '#8A8098', w: 600 });

module.exports = { ...L, laneTop, deepSide, ear, fist, rxGoggles, frozenTowel, wristRing,
  recordDetail3, recordDone4, missionScreen, myRank2, siegeHot3, meetMake2, meetList4 };
