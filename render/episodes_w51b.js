// 물루의 수영일기 EP.167~173 (2026-12 셋째 주 게시분, 컷 8장)
const L = require('./w51_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, AP, AM, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed,
  ln, ell, path, tag, calendar, noteCard, entrance, handShape, nightStreet, reflectBand, ticket, shoulderX, entryMap,
  writeScreen2, feedOwn, checkin2, certPhoto, stampDone } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));
const knees = (x, y) => G(ell(x, y, 22, 16, P.skin) + ell(x + 60, y + 6, 22, 16, P.skin));
const legs = (x, y, bent) => { const d = bent ? `M${x},${y} l60,-50 l60,50` : `M${x},${y} h130`; const fx = x + (bent ? 120 : 130);
  return G(`<path d="${d}" fill="none" stroke="${LINE}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${P.skin}" stroke-width="23" stroke-linecap="round" stroke-linejoin="round"/>` + `<rect x="${x - 46}" y="${y - 22}" width="50" height="44" rx="12" fill="${P.purple}" stroke="${LINE}" stroke-width="3"/>` + ell(fx + 12, y, 18, 10, P.skin)); };

module.exports = [
  // ════ EP.167 손이 가운데로
  { ep: '167', title: '손이 가운데로', teaser: '나는 왜 지그재그로 갈까',
    cover: { char: swimmer({ expr: 'worried', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'forward', expr: 'worried' }) + sfx(820, 720, '지그재그?', { size: 64, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('자유형 50m') + B(90, 340, '쭉쭉 가 보자!', { tail: 'none', size: 30 }),
      pool(240) + swimHead('mulu', 420, 222, .6, { gog: 'eyes', expr: 'shock' }) + waterFront(262) + sweat(470, 160) +
      B(40, 330, '왜 자꾸 레인줄 쪽으로…', { tail: 'none', size: 27 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'worried' }) +
      B(20, 40, '손이 머리 앞 가운데로\n넘어가고 있어!', { tail: 'bl', size: 26 }),
      entryMap(true) + caption('위에서 보면 X자') + tag(400, 480, '❌'),
      entryMap(false) + caption('손은 어깨 앞으로 쭉') + tag(400, 480, '⭕'),
      underwater() + lying(250, 300, .6, { expr: 'determined' }) + bubbles([[440, 250, 10], [455, 220, 7]]) +
      caption('11자로 쭉— 쭉—') + speed(120, 260),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'sparkle' }) + swimHead('yoonseul', 150, 222, .56, { gog: 'eyes', expr: 'wink' }) + waterFront(262) + sparkle(245, 110, 14) +
      B(70, 340, '똑바로 왔다!', { tail: 'none', size: 32 }),
      tipPanel(swimHead('mulu', 245, 190, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 손 입수 위치', '자유형 손은 어깨선 앞으로 넣어요.\n머리 앞 가운데로 넘어가면 몸이 지그재그!\n위에서 봤을 때 두 팔이 11자가 되게 쭉~'),
    ] },

  // ════ EP.168 사진 한 장, 기록 한 줄 (앱: ＋ → 오늘의 수영 기록 · 수영 기록 함께 남기기 · 게시하기)
  { ep: '168', title: '사진 한 장,\n기록 한 줄', teaser: '이날 몇 m 했더라?',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: momP({ x: 380, y: 800, s: 1.25, outfit: 'swim', cap: true, gog: 'head', arms: 'wave', expr: 'happy' }) +
      person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'swim', cap: true, gog: 'head', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }),
    panels: [
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, .9)) }) +
      caption('사진첩 정리 중') + B(70, 60, '이날 몇 m 했더라?', { tail: 'bl', size: 29 }),
      pool(240) + momHead(160, 222, .58, { gog: 'eyes', expr: 'happy' }) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('토요일, 엄마랑 같이') + sfx(245, 430, '800m 완주!', { size: 46, rot: -4, color: '#5BB8E0' }),
      lockers() + momP({ x: 150, y: 230, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 360, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(200, 40, '사진 한 장 찍자!', { tail: 'br', size: 27 }),
      appBg() + appPhone(145, 92, 1.0, writeScreen2(0), { tab: '피드', plus: false }) + hands(245, 440, 1) +
      caption('＋ → 「오늘의 수영 기록」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, writeScreen2(1), { tab: '피드', plus: false }) + hands(245, 440, 1) +
      caption('「수영 기록 함께 남기기」') + sfx(410, 330, '톡!', { size: 50, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, feedOwn(), { tab: '피드' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「게시하기」 → 피드에 쏙'),
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      B(10, 40, '사진 보니까\n또 가고 싶다~', { tail: 'bl', size: 27 }) + B(300, 40, '토요일 또!', { tail: 'br', size: 27 }),
      tipPanel(momHead(170, 190, .5, { gog: 'eyes', expr: 'happy' }) + swimHead('mulu', 330, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 사진과 기록 함께 남기기', '물루 앱 ＋ → 「오늘의 수영 기록」\n사진·메모에 「수영 기록 함께 남기기」를 켜고\n레인 길이·왕복 수·시간까지 넣어 「게시하기」!'),
    ] },

  // ════ EP.169 하루에 3km?!
  { ep: '169', title: '하루에 3km?!', teaser: '연말 목표, 너무 컸나',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: momP({ x: 380, y: 790, s: 1.3, outfit: 'apron', arms: 'hips', expr: 'angry' }) + person('mulu', { x: 740, y: 800, s: 1.2, outfit: 'hoodie', arms: 'face', expr: 'cry' }) + sfx(740, 660, '욱신…', { size: 54, rot: 8 }),
    panels: [
      home() + calendar(360, 150, .8, []) + person('mulu', { x: 160, y: 240, s: .8, outfit: 'hoodie', arms: 'fist', expr: 'determined' }) +
      B(20, 40, '연말까지\n매일 3km!', { tail: 'bl', size: 28 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('평소엔 1km인데…') + sfx(245, 430, '3km 간다!', { size: 52, rot: -6, color: '#5BB8E0' }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'cry' }) + sfx(390, 170, '욱신!', { size: 44, rot: 10, color: '#E07A5F' }) +
      caption('다음 날') + B(40, 70, '어깨가… 욱신…', { tail: 'bl', size: 29 }),
      home() + momP({ x: 245, y: 240, s: .86, outfit: 'apron', arms: 'hips', expr: 'angry' }) +
      sfx(245, 90, '김물루!!', { size: 62, rot: -6, color: '#E07A5F' }) + B(30, 380, '누가 갑자기 세 배를 하래!', { tail: 'none', size: 26 }),
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'point', expr: 'worried' }) + person('mulu', { x: 360, y: 250, s: .72, outfit: 'hoodie', arms: 'down', expr: 'sad' }) +
      B(10, 40, '몸도 적응할\n시간이 필요해.', { tail: 'bl', size: 27 }),
      bg('#F1FBF9') + noteCard(245, 160, '이번 주 1km\n다음 주 1.1km', '#FFF6C9', 300) + sparkle(420, 140, 12) +
      caption('조금씩 늘리기') + B(80, 380, '천천히, 길게!', { tail: 'none', size: 32 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('일주일 뒤') + B(70, 340, '어깨도 멀쩡, 기분도 최고!', { tail: 'none', size: 26 }),
      tipPanel(calendar(150, 160, .8, [2, 5, 9, 12]) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 거리 늘리기', '거리는 한 번에 확 늘리지 말고 조금씩!\n지난주보다 10% 안팎이면 충분해요.\n통증이 며칠 계속되면 쉬고 진료를 받아요.'),
    ] },

  // ════ EP.170 산책길 도장 (앱: 체크인 · 인증하기 · 첫 방문! · 우리 동네 N곳 중 M곳 도장)
  { ep: '170', title: '산책길 도장', teaser: '캐치가 찾아낸 수영장',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'wave', gog: 'eyes' }) },
    titleArt: catchDog({ x: 400, y: 860, s: 1.5, pose: 'sit', expr: 'happy' }) + person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }),
    panels: [
      street('#E8E2F6') + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'down', expr: 'smile' }) + catchDog({ x: 340, y: 360, s: .6, pose: 'run', expr: 'happy' }) +
      caption('캐치랑 저녁 산책') + B(300, 120, '멍!', { tail: 'bl', size: 30 }),
      entrance('별빛 구민수영장') + person('mulu', { x: 170, y: 270, s: .7, outfit: 'hoodie', arms: 'spread', expr: 'shock' }) + catchDog({ x: 360, y: 390, s: .5, pose: 'sit', expr: 'happy' }) +
      B(20, 30, '여기 수영장이 있었어?!', { tail: 'bl', size: 26 }),
      entrance('별빛 구민수영장') + person('mulu', { x: 245, y: 270, s: .74, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + ticket(400, 200, 1.1) +
      caption('다음 날 아침, 수영 끝!'),
      appBg() + appPhone(145, 92, 1.0, checkin2('별빛 구민수영장'), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('근처 배너 → 「인증하기」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, certPhoto('별빛 구민수영장'), { plus: false, tabs: false }) + hands(245, 440, 1) +
      caption('GPS + 입장권 사진') + sfx(410, 330, '찰칵!', { size: 44, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, stampDone(4, 5), { plus: false, tabs: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) + sparkle(400, 120, 12) +
      caption('「첫 방문!」 도장 쾅'),
      home() + person('mulu', { x: 200, y: 240, s: .8, outfit: 'hoodie', arms: 'up', expr: 'happy' }) + catchDog({ x: 390, y: 340, s: .58, pose: 'sit', expr: 'happy' }) +
      B(20, 40, '캐치 덕분에\n도장 하나 더!', { tail: 'bl', size: 27 }) + B(340, 190, '멍!', { tail: 'bc', size: 28 }),
      tipPanel(catchDog({ x: 160, y: 140, s: .6, pose: 'sit', expr: 'happy' }) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 새 수영장 체크인', '수영장 근처 배너 → 「인증하기」\nGPS와 입장권(또는 기록) 사진이면 체크인!\n「우리 동네 N곳 중 M곳 도장」도 모아 봐요.'),
    ] },

  // ════ EP.171 무릎이 퐁퐁
  { ep: '171', title: '무릎이 퐁퐁', teaser: '배영인데 자전거를 탔다',
    cover: { char: swimmer({ expr: 'shock', arms: 'spread', gog: 'eyes' }) },
    titleArt: legs(300, 900, true) + legs(640, 870, false) + sfx(560, 1060, '자전거 vs 쭉', { size: 54, rot: -4 }),
    panels: [
      pool(240) + swimHead('mulu', 200, 222, .62, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('배영 발차기 연습') + sfx(300, 430, '첨벙첨벙!', { size: 50, rot: -4, color: '#5BB8E0' }),
      pool(240) + swimHead('mulu', 140, 222, .56, { gog: 'eyes', expr: 'determined' }) + knees(300, 250) + waterFront(262) +
      sfx(330, 180, '퐁! 퐁!', { size: 46, rot: 8 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'wink' }) +
      B(20, 40, '무릎이 물 밖으로\n퐁퐁 나와~', { tail: 'bl', size: 27 }),
      bg('#FFF4EC') + legs(60, 240, true) + legs(280, 230, false) + tag(120, 330, '자전거 ❌') + tag(345, 330, '길게 ⭕') +
      caption('무릎만 굽히면 자전거'),
      underwater() + lying(250, 300, .6, { expr: 'determined' }) + bubbles([[120, 260, 10], [100, 230, 7]]) +
      caption('허벅지부터, 다리는 길게'),
      pool(240) + swimHead('mulu', 160, 222, .6, { gog: 'eyes', expr: 'smile' }) + waterFront(262) + bubbles([[320, 250, 10], [350, 245, 7], [380, 252, 9]]) +
      caption('수면엔 살짝 물보라만') + sfx(260, 430, '보글보글~', { size: 46, rot: -4, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'sparkle' }) + swimHead('yoonseul', 150, 222, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(262) + sparkle(245, 110, 14) +
      B(60, 340, '무릎이 안 보인다!', { tail: 'none', size: 32 }),
      tipPanel(legs(110, 200, false) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 배영 발차기', '무릎만 굽히면 자전거 타기가 돼요.\n허벅지부터 다리를 길게 쓰고\n발등으로 물을 위로 차 올려요.'),
    ] },

  // ════ EP.172 캐치의 반짝 목줄
  { ep: '172', title: '캐치의 반짝 목줄', teaser: '깜깜한 수영 가는 길',
    cover: { char: swimmer({ expr: 'happy', arms: 'up', gog: 'eyes' }) },
    titleArt: catchDog({ x: 420, y: 860, s: 1.6, pose: 'sit', expr: 'happy' }) + reflectBand(420, 935, 1.4) + reflectBand(760, 860, 2),
    panels: [
      nightStreet() + person('mulu', { x: 200, y: 250, s: .8, outfit: 'casual', arms: 'down', expr: 'normal' }) +
      caption('저녁 7시, 수영 가는 길') + B(240, 80, '벌써 깜깜하네~', { tail: 'bl', size: 27 }),
      nightStreet() + G(PROPS.car(330, 420, .9)) + person('mulu', { x: 140, y: 250, s: .78, outfit: 'casual', arms: 'spread', expr: 'shock' }) + sweat(200, 170) +
      sfx(330, 140, '빵—!', { size: 64, rot: 8, color: '#FFE9A8' }),
      home() + momP({ x: 245, y: 240, s: .86, outfit: 'apron', arms: 'hips', expr: 'angry' }) +
      B(30, 40, '까만 옷 입고 밤길 다니면\n안 보인다니까!', { tail: 'bl', size: 25 }),
      home() + catchDog({ x: 245, y: 300, s: .9, pose: 'sit', expr: 'happy' }) + reflectBand(245, 330, .8) + sparkle(120, 180, 14) + sparkle(380, 160, 12) +
      caption('캐치의 반짝 목줄') + B(300, 80, '멍!', { tail: 'bl', size: 30 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'hold', expr: 'sparkle' }) + reflectBand(245, 360, .9) +
      B(60, 40, '캐치도 반짝이는데\n나도 해야지!', { tail: 'bl', size: 27 }),
      nightStreet() + person('mulu', { x: 200, y: 250, s: .8, outfit: 'hoodie', arms: 'wave', expr: 'happy' }) + reflectBand(150, 320, .7) + sparkle(90, 260, 12) +
      caption('밝은 옷 + 반사 밴드'),
      home() + person('mulu', { x: 200, y: 240, s: .8, outfit: 'hoodie', arms: 'wave', expr: 'happy' }) + catchDog({ x: 390, y: 340, s: .58, pose: 'sit', expr: 'happy' }) + reflectBand(390, 380, .5) +
      B(20, 40, '다녀왔습니다~', { tail: 'bl', size: 28 }) + B(340, 190, '멍!', { tail: 'bc', size: 28 }),
      tipPanel(reflectBand(160, 200, 1.4) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 어두운 길 수영 가기', '어두운 길엔 밝은 옷과 반사 소품을 챙겨요.\n이어폰 소리는 작게, 건널목에선 한 번 더 확인!\n수영 끝나면 머리는 꼭 말리고 나가요.'),
    ] },

  // ════ EP.173 한 손만 짚었더니
  { ep: '173', title: '한 손만 짚었더니', teaser: '평영 턴엔 규칙이 있다',
    cover: { char: swimmer({ expr: 'shock', arms: 'wave', gog: 'eyes' }) },
    titleArt: handShape(400, 880, 2.2, true) + handShape(700, 880, 2.2, true) + sfx(560, 1080, '탁탁!', { size: 64, rot: -4 }),
    panels: [
      pool(240) + swimHead('mulu', 200, 222, .62, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('평영 50m 연습') + B(220, 340, '개구리처럼~', { tail: 'none', size: 30 }),
      pool(240) + swimHead('mulu', 420, 222, .6, { gog: 'eyes', expr: 'happy' }) + waterFront(262) + handShape(470, 210, .5, true) +
      sfx(200, 430, '한 손 탁!', { size: 50, rot: -6 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'worried' }) +
      B(20, 40, '평영은 두 손으로\n동시에 짚어야 해~', { tail: 'bl', size: 27 }),
      bg('#F1FBF9') + handShape(170, 280, 1.4, true) + handShape(320, 280, 1.4, true) +
      caption('평영·접영 = 양손 동시 터치') + sfx(245, 470, '탁탁!', { size: 56, rot: -4 }),
      pool(240) + swimHead('mulu', 150, 222, .58, { gog: 'head', expr: 'worried' }) + swimHead('yoonseul', 330, 222, .56, { gog: 'head', expr: 'wink' }) + waterFront(262) +
      B(20, 320, '연습인데도?', { tail: 'none', size: 27 }) + B(230, 400, '대회 규칙이야.\n습관이 중요해!', { tail: 'none', size: 25 }),
      pool(240) + swimHead('mulu', 420, 222, .6, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('양손 터치 → 몸 돌리고 → 벽 차기') + sfx(200, 430, '탁탁, 휙!', { size: 50, rot: -6, color: '#3F8FB8' }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) +
      caption('지나가던 아빠') + B(10, 70, '…턴 좋다.', { tail: 'bl', size: 28 }) + B(290, 120, '들었어?!', { tail: 'br', size: 27 }),
      tipPanel(handShape(120, 190, .8, true) + handShape(220, 190, .8, true) + swimHead('mulu', 360, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 평영·접영 턴', '평영과 접영은 벽에 두 손을 동시에 짚어요.\n대회에선 한 손 터치는 실격이에요!\n연습 때부터 양손 터치 → 턴을 습관으로.'),
    ] },
];
