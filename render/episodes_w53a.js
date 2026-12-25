// 물루의 수영일기 EP.202~208 (2026-12 마지막 날~2027-01 첫째 주 게시분, 컷 8장)
const L = require('./w53_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed, cafe,
  ln, tag, heart, laneTop, calendar, snowflakes, night, nightPool, winter, office,
  feetTop, alarmCard, signupWeb, feedLast, feedReply, searchQ, poolSheet, detailIntro2 } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.202 올해 마지막 물결 (앱: 피드 🌊 응원하기 · 댓글)
  { ep: '202', title: '올해 마지막 물결', teaser: '윤슬의 마지막 수영 글',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 400, y: 790, s: 1.3, outfit: 'hoodie', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, 1.1)) }) + sfx(780, 720, '🌊!', { size: 90, rot: 10 }),
    panels: [
      home('#EEE8FA') + snowflakes() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'phone', expr: 'normal', prop: G(PROPS.phone(68, 30, .9)) }) +
      caption('12월 31일 밤') + B(40, 80, '올해 마지막 날이네…', { tail: 'bl', size: 29 }),
      appBg() + appPhone(145, 92, 1.0, feedLast(false), { tab: '피드' }) + hands(245, 440, 1) +
      caption('피드에 윤슬의 글'),
      home('#EEE8FA') + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) + sparkle(110, 150, 14) +
      B(40, 70, '오늘도 1km 했어?!\n마지막 날까지!', { tail: 'bl', size: 27 }),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, feedLast(true, 24), { tab: '피드' }) + hands(245, 440, 1) +
      caption('「🌊 응원하기」 꾹!') + sfx(410, 330, '촤악~', { size: 40, rot: 10, color: '#3F8FB8' }),
      appBg() + appPhone(145, 92, 1.0, feedReply(), { tab: '피드' }) + hands(245, 440, 1) +
      caption('댓글도 한 줄'),
      street('#C9C3DE') + snowflakes() + person('yoonseul', { x: 245, y: 240, s: .82, outfit: 'trend', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) + heart(360, 160, 1.4) +
      caption('그 시각, 윤슬') + B(20, 80, '물루다! 응원 왔다~', { tail: 'bl', size: 29 }),
      home('#EEE8FA') + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'up', expr: 'happy' }) + catchDog({ x: 360, y: 390, s: .7, expr: 'happy' }) +
      B(20, 40, '내년에도\n같이 헤엄치자!', { tail: 'bl', size: 28 }) + B(320, 200, '멍!', { tail: 'bl', size: 30 }),
      tipPanel(swimHead('mulu', 170, 190, .5, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 330, 190, .5, { gog: 'eyes', expr: 'wink' }) + waterFront(230, .85, 330),
        '물루 TIP · 친구 글에 응원 남기기', '물루 앱 피드 탭 → 「🌊 응원하기」\n친구의 수영 기록에 물결을 보내고\n💬 댓글로 한마디 남겨요.'),
    ] },

  // ════ EP.203 엄지발가락 스치기
  { ep: '203', title: '엄지발가락 스치기', teaser: '다리 사이로 물이 샌다',
    cover: { char: swimmer({ expr: 'worried', arms: 'spread', gog: 'eyes' }) },
    titleArt: feetTop(540, 860, 2.2) + sfx(800, 720, '스윽~', { size: 70, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .64, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('올해 마지막 수영') + sfx(245, 430, '첨벙첨벙!', { size: 52, rot: -6, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 245, 226, .6, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(60, 340, '발차기 열심히 하는데…', { tail: 'none', size: 28 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'normal' }) +
      B(20, 40, '다리가 쩍 벌어졌어!', { tail: 'bl', size: 28 }),
      bg('#BFE6F5') + feetTop(245, 280, 1.4, true) + tag(245, 440, '❌') + caption('위에서 본 물루의 발'),
      bg('#BFE6F5') + feetTop(245, 280, 1.4, false) + tag(245, 440, '⭕') + caption('엄지끼리 스칠 듯이'),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 200) +
      sfx(245, 430, '쭉— 쭉—', { size: 54, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('mulu', { x: 150, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + person('yoonseul', { x: 360, y: 220, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }) +
      B(10, 40, '올해 마무리\n제대로 했다!', { tail: 'bl', size: 27 }),
      tipPanel(feetTop(245, 220, .9, false),
        '물루 TIP · 자유형 발 간격', '발차기할 땐 두 엄지발가락이 스칠 듯 가깝게!\n다리가 벌어지면 힘이 옆으로 새요.\n발목은 힘을 빼고 안쪽으로 살짝 모아요.'),
    ] },

  // ════ EP.204 부딪혔다!
  { ep: '204', title: '부딪혔다!', teaser: '송년 수영, 레인이 꽉 찼다',
    cover: { char: swimmer({ expr: 'shock', arms: 'spread', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'shock' }) + sfx(800, 720, '쿵!', { size: 96, rot: 10 }),
    panels: [
      laneTop(4) + caption('한 해 마지막 저녁 수영'),
      pool(240) + swimHead('mulu', 210, 222, .58, { gog: 'eyes', expr: 'shock' }) + momHead(300, 222, .56, { gog: 'eyes', expr: 'shock' }) + waterFront(262) +
      sfx(255, 430, '쿵!', { size: 72, rot: -6 }),
      poolDeck(400) + person('mulu', { x: 150, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'worried' }) + momP({ x: 360, y: 220, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'shock' }) +
      B(10, 40, '앗, 괜찮으세요?!', { tail: 'bl', size: 28 }) + B(290, 160, '…엄마야?', { tail: 'br', size: 27 }),
      poolDeck(400) + momP({ x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'hips', expr: 'normal' }) +
      B(20, 40, '부딪히면 멈추고\n괜찮은지 먼저 묻기!', { tail: 'bl', size: 26 }),
      pool(240) + swimHead('mulu', 330, 222, .58, { gog: 'eyes', expr: 'normal' }) + momHead(150, 222, .56, { gog: 'eyes', expr: 'smile' }) + waterFront(262) +
      caption('벽에서 순서 정리하고'),
      underwater() + lying(250, 300, .6, { expr: 'determined' }) + bubbles([[440, 250, 10], [455, 220, 7]]) +
      caption('앞도 살짝 보면서'),
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'hips', expr: 'happy' }) + person('mulu', { x: 360, y: 240, s: .76, outfit: 'hoodie', arms: 'face', expr: 'smile' }) +
      B(10, 40, '올해 마지막 쿵이\n엄마라 다행이다~', { tail: 'bl', size: 26 }),
      tipPanel(swimHead('mulu', 170, 190, .5, { gog: 'eyes', expr: 'worried' }) + momHead(330, 190, .5, { gog: 'eyes', expr: 'smile' }) + waterFront(230, .85, 330),
        '물루 TIP · 레인에서 부딪혔을 때', '멈춰서 괜찮은지 먼저 묻고 가볍게 사과해요.\n순서는 벽에서 다시 정리하기!\n헤엄칠 땐 가끔 앞을 살짝 봐요.'),
    ] },

  // ════ EP.205 수영 요일 정하기
  { ep: '205', title: '새해엔 요일부터', teaser: '“올해는 매일 갈 거야!”',
    cover: { char: swimmer({ expr: 'determined', arms: 'up', gog: 'eyes' }) },
    titleArt: calendar(540, 860, 2.2, [0, 2, 5]) + sfx(820, 700, '월·수·토', { size: 56, rot: 10 }),
    panels: [
      home('#FFF1E6') + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + sparkle(110, 140, 14) +
      caption('1월 1일 아침') + B(40, 80, '올해는 매일 수영!', { tail: 'bl', size: 30 }),
      home('#FFF1E6') + person('dad', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'down', expr: 'flat' }) +
      B(40, 70, '작년에도\n그랬지.', { tail: 'bl', size: 30 }),
      home('#FFF1E6') + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'worried' }) + sweat(330, 160) +
      B(40, 70, '3일 가고\n쉬었던 기억이…', { tail: 'bl', size: 28 }),
      home('#FFF1E6') + momP({ x: 245, y: 240, s: .84, outfit: 'apron', arms: 'point', expr: 'happy' }) +
      B(20, 40, '매일 말고\n요일을 정해 봐~', { tail: 'bl', size: 28 }),
      bg('#FFF6EC') + calendar(245, 280, 1.8, [0, 2, 5]) + caption('월·수·토, 딱 세 번'),
      bg('#FFF6EC') + calendar(245, 280, 1.8, [0, 2, 5, 7, 9, 12]) + sparkle(420, 120, 14) +
      caption('2주 뒤') + sfx(245, 470, '쏙쏙 채워짐!', { size: 44, rot: -4, color: '#0E9F93' }),
      poolDeck(400) + person('mulu', { x: 150, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + person('dad', { x: 360, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'proud' }) +
      B(10, 40, '이번엔 지켰다!', { tail: 'bl', size: 28 }) + B(290, 140, '…호오.', { tail: 'br', size: 28 }),
      tipPanel(calendar(245, 210, .9, [0, 2, 5]),
        '물루 TIP · 수영 요일 정하기', '“매일”보다 “월·수·토”처럼 요일을 정해요.\n일정이 생기면 그 주 안에서 하루만 옮기기!\n작게 정해야 오래가요.'),
    ] },

  // ════ EP.206 여행지에서도 (앱: 탐색 탭 → 수영장 검색)
  { ep: '206', title: '바닷가 마을 수영장', teaser: '새해 가족 여행에도 수영가방',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 400, y: 790, s: 1.3, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }) + G(PROPS.swimBag(760, 860, 1.4)) + sfx(780, 700, '챙겼지!', { size: 60, rot: 10 }),
    panels: [
      street('#DDEBFF') + G(PROPS.car(245, 410, 1.1)) + person('mulu', { x: 120, y: 240, s: .7, outfit: 'hoodie', arms: 'wave', expr: 'happy', prop: G(PROPS.swimBag(60, 120, .7)) }) +
      caption('새해 가족 여행') + B(220, 90, '수영가방도 챙겼지~', { tail: 'bl', size: 25 }),
      home('#EAF2FF') + momP({ x: 150, y: 240, s: .76, outfit: 'casual', arms: 'hips', expr: 'shock' }) + person('mulu', { x: 360, y: 240, s: .74, outfit: 'hoodie', arms: 'phone', expr: 'smile', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(10, 40, '여행까지 와서?!', { tail: 'bl', size: 28 }) + B(280, 150, '근처에 있겠지~', { tail: 'br', size: 25 }),
      appBg() + appPhone(145, 92, 1.0, searchQ('파도마을', ['파도마을 실내수영장', '파도마을 문화센터 수영장'], 0), { tab: '탐색' }) + hands(245, 440, 1) +
      caption('탐색 탭 「수영장 검색」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, poolSheet('파도마을 실내수영장', '25m · 숙소에서 차로 7분'), { tab: '탐색' }) + hands(245, 440, 1) +
      caption('시트에서 「상세 보기」'),
      appBg() + appPhone(145, 92, 1.0, detailIntro2('파도마을 실내수영장'), { tab: '탐색', plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('소개에서 미리 확인'),
      glassPoolSea() + swimHead('mulu', 245, 300, .6, { gog: 'eyes', expr: 'sparkle' }) + waterFront(340) +
      B(40, 70, '창밖이 바다야!', { tail: 'bl', size: 30 }),
      home('#EAF2FF') + momP({ x: 150, y: 240, s: .76, outfit: 'casual', arms: 'down', expr: 'happy' }) + person('mulu', { x: 360, y: 240, s: .74, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      B(10, 40, '다음엔 엄마도\n수영복 챙길래!', { tail: 'bl', size: 26 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'sparkle' }) + waterFront(230, .85, 330),
        '물루 TIP · 여행지 수영장 찾기', '물루 앱 탐색 탭 → 「수영장 검색」\n지역 이름으로 찾고 시트에서 「상세 보기」!\n소개를 미리 읽고 출발해요.'),
    ] },

  // ════ EP.207 빠른 사람이 앞
  { ep: '207', title: '빠른 사람이 앞', teaser: '자꾸 뒤에서 발이 닿는다',
    cover: { char: swimmer({ expr: 'worried', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 400, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'point', expr: 'normal' }) + person('dad', { x: 760, y: 790, s: 1.25, outfit: 'trunks', arms: 'down', expr: 'flat' }),
    panels: [
      pool(240) + swimHead('mulu', 160, 222, .58, { gog: 'eyes', expr: 'normal' }) + swimHead('dad', 330, 222, .58, { gog: 'eyes', expr: 'flat' }) + waterFront(262) +
      caption('아빠랑 새해 첫 수영') + B(60, 340, '내가 먼저 갈게!', { tail: 'none', size: 30 }),
      pool(240) + swimHead('mulu', 200, 222, .58, { gog: 'eyes', expr: 'shock' }) + swimHead('dad', 290, 222, .56, { gog: 'eyes', expr: 'flat' }) + waterFront(262) +
      sfx(245, 430, '톡… 톡…', { size: 56, rot: -6 }),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) + speed(160, 200) +
      B(60, 340, '쫓기는 기분이야…', { tail: 'none', size: 30 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .82, outfit: 'trunks', arms: 'point', expr: 'flat' }) +
      B(20, 40, '빠른 사람이 앞.\n그게 다 편하다.', { tail: 'bl', size: 27 }),
      laneTop(3) + caption('빠른 순서로 출발'),
      pool(240) + swimHead('dad', 150, 222, .56, { gog: 'eyes', expr: 'flat' }) + swimHead('mulu', 340, 222, .58, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('내 속도로 여유롭게'),
      poolDeck(400) + person('mulu', { x: 150, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + person('dad', { x: 360, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) +
      B(10, 40, '근데 아빠가\n두 바퀴 앞섰어…', { tail: 'bl', size: 26 }) + B(300, 150, '흠.', { tail: 'br', size: 30 }),
      tipPanel(swimHead('dad', 170, 190, .5, { gog: 'eyes', expr: 'flat' }) + swimHead('mulu', 330, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 레인 출발 순서', '같은 레인에선 빠른 사람부터 출발해요.\n뒤에서 자꾸 닿으면 벽에서 순서를 바꾸기!\n모두 자기 속도로 편하게 돌 수 있어요.'),
    ] },

  // ════ EP.208 강습 신청 오픈런
  { ep: '208', title: '강습 신청 오픈런', teaser: '9시 정각, 손가락 준비',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: alarmCard(540, 860, 2) + sfx(820, 700, '두근!', { size: 70, rot: 10 }),
    panels: [
      office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, .9)) }) +
      caption('다음 달 강습 신청일') + B(40, 80, '지난번엔 1분 만에 마감…', { tail: 'bl', size: 26 }),
      office() + person('yoonseul', { x: 245, y: 240, s: .84, outfit: 'trend', arms: 'point', expr: 'wink' }) +
      B(20, 40, '공지부터 미리 봐!\n방법·시간 다 나와 있어', { tail: 'bl', size: 25 }),
      bg('#F4F2FA') + alarmCard(245, 280, 1.3, '08:55') + caption('알람은 5분 전'),
      office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'phone', expr: 'determined', prop: G(PROPS.phone(68, 30, .9)) }) + sweat(330, 160) +
      sfx(245, 470, '8:59…', { size: 52, rot: -4 }),
      signupWeb(false) + sfx(400, 470, '됐다!', { size: 50, rot: 8, color: '#0E9F93' }),
      office() + person('mulu', { x: 150, y: 240, s: .76, outfit: 'office', arms: 'up', expr: 'sparkle' }) + person('yoonseul', { x: 360, y: 240, s: .74, outfit: 'trend', arms: 'wave', expr: 'happy' }) +
      B(10, 40, '중급반 들어갔어!', { tail: 'bl', size: 28 }) + B(300, 150, '축하~!', { tail: 'br', size: 28 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'hold', expr: 'smile', prop: G(PROPS.swimBag(0, 120, .8)) }) +
      B(40, 70, '마감됐으면\n대기 신청할 뻔!', { tail: 'bl', size: 28 }),
      tipPanel(alarmCard(245, 200, .7, '08:55'),
        '물루 TIP · 강습 신청하는 날', '신청 날짜·방법은 수영장 공지에서 미리 확인!\n시작 5분 전에 알람을 맞춰 두고,\n마감되면 대기 신청도 알아봐요.'),
    ] },
];

// 바다가 보이는 수영장 (로컬)
function glassPoolSea() {
  return L.bg('#CFEFFF') + L.pencil([0, 1, 2, 3, 4].map(i => L.sh('rect', { x: i * 100 - 6, y: -10, width: 96, height: 230 }, '#E6F7FF', { lw: 3 })).join('')) +
    `<path d="M0,170 q40,-10 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 V220 H0Z" fill="#7FC9EC"/>` +
    L.tiles(L.P.paper, '#F1DECF', 46, 220, 300) + L.water(300);
}
