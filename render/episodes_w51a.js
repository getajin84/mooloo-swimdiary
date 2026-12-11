// 물루의 수영일기 EP.160~166 (2026-12 셋째 주 게시분, 컷 8장)
const L = require('./w51_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, garage, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, AP, AM, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed, cafe,
  watch, ln, tag, showerRoom, tFloor, restroom, earplug, nearScreen, poolSheet, detailIntro2, linkScreen, watchBanner3, paceClock } = L;

const momP = (o) => PINK(person('mom', o));
const T = (x, y, s = 1) => G(`<g transform="translate(${x},${y}) scale(${s})"><rect x="-12" y="-90" width="24" height="90" fill="#2F5466"/><rect x="-46" y="0" width="92" height="24" fill="#2F5466"/></g>`);

module.exports = [
  // ════ EP.160 바닥의 T자
  { ep: '160', title: '바닥의 T자', teaser: '벽이 갑자기 나타났다',
    cover: { char: swimmer({ expr: 'shock', arms: 'up', gog: 'eyes' }) },
    titleArt: T(380, 900, 3) + person('mulu', { x: 720, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'point', expr: 'sparkle' }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('새벽 자유형 25m') + B(70, 340, '오늘은 쉬지 않고!', { tail: 'none', size: 30 }),
      underwater() + lying(230, 300, .6, { expr: 'determined' }) + bubbles([[430, 250, 12], [445, 215, 8]]) +
      caption('물속은 다 똑같아 보여…'),
      pool(240) + swimHead('mulu', 420, 222, .62, { gog: 'eyes', expr: 'shock' }) + waterFront(262) + sweat(470, 160) +
      sfx(190, 430, '쿵!', { size: 80, rot: -8 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'worried' }) +
      B(30, 40, '바닥 선 끝에\nT자 못 봤어?', { tail: 'bl', size: 28 }),
      tFloor(true) + caption('검은 선 끝의 T자') + B(40, 300, '여기서부터\n벽이 가까워요!', { tail: 'none', size: 27 }),
      tFloor(true) + lying(250, 150, .45, { expr: 'sparkle' }) + sfx(370, 330, 'T 보였다!', { size: 44, rot: 8, color: '#1F5C6B' }),
      pool(240) + swimHead('mulu', 380, 222, .62, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 150, 222, .56, { gog: 'eyes', expr: 'wink' }) + waterFront(262) + sparkle(250, 110, 14) +
      B(40, 340, '벽 앞에서 딱 멈춤!', { tail: 'none', size: 30 }),
      tipPanel(T(150, 200, 1.2) + swimHead('mulu', 330, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 바닥 T자 보기', '바닥 검은 선 끝에 T자가 보이면 벽이 가까워요.\n고개를 들지 않고도 벽까지 거리를 알 수 있어요.\nT자가 보이면 팔 하나 더 젓고 터치·턴 준비!'),
    ] },

  // ════ EP.161 아빠 따라 옆 동네 (앱: 탐색 탭 · 📍 가까운 수영장 · 상세 보기 · 팔로우)
  { ep: '161', title: '아빠 따라 옆 동네', teaser: '수리 3시간, 나는 수영 1시간',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('dad', { x: 360, y: 800, s: 1.25, outfit: 'coverall', arms: 'hips', expr: 'flat', prop: G(PROPS.wrench(70, 120, 1)) }) +
      person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }),
    panels: [
      garage() + person('dad', { x: 150, y: 240, s: .78, outfit: 'coverall', arms: 'hips', expr: 'flat' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) +
      B(10, 40, '내일 옆 동네\n출장 수리.', { tail: 'bl', size: 27 }) + B(270, 120, '나도 갈래!', { tail: 'br', size: 28 }),
      street() + G(PROPS.car(245, 400, 1.1)) + person('dad', { x: 120, y: 230, s: .7, outfit: 'coverall', arms: 'down', expr: 'flat' }) +
      caption('옆 동네 도착') + B(150, 60, '3시간은 걸린다.', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, nearScreen(false), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('탐색 탭 → 「📍 가까운 수영장」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, poolSheet('솔숲 수영장', '25m · 정비소에서 도보 8분'), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      sfx(410, 330, '8분!', { size: 46, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, detailIntro2('솔숲 수영장'), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('「상세 보기」 → 소개 확인'),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + sparkle(110, 110, 14) + sparkle(390, 90, 12) +
      B(60, 340, '처음 온 수영장 최고~', { tail: 'none', size: 30 }),
      garage() + person('dad', { x: 150, y: 240, s: .78, outfit: 'coverall', arms: 'down', expr: 'flat' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'hoodie', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(10, 40, '다음 출장도\n따라올 거냐.', { tail: 'bl', size: 27 }) + B(260, 40, '「팔로우」\n해 뒀지!', { tail: 'br', size: 27 }),
      tipPanel(G(PROPS.phone(170, 170, 2.2)) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 낯선 동네에서 수영장 찾기', '물루 앱 탐색 탭 → 「📍 가까운 수영장」\n시트에서 「상세 보기」로 소개를 보고\n또 가고 싶은 곳은 「팔로우」!'),
    ] },

  // ════ EP.162 등으로 출발
  { ep: '162', title: '등으로 출발', teaser: '배영은 어떻게 출발해?',
    cover: { char: swimmer({ expr: 'worried', arms: 'up', gog: 'eyes' }) },
    titleArt: person('dad', { x: 420, y: 790, s: 1.35, outfit: 'trunks', arms: 'up', expr: 'flat' }) + sfx(820, 720, '쭉—!', { size: 80, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 120, 222, .62, { gog: 'eyes', expr: 'worried' }) + waterFront(262) +
      caption('배영 연습하는 날') + B(150, 340, '출발은… 어떻게 하지?', { tail: 'none', size: 28 }),
      pool(240) + swimHead('mulu', 120, 230, .62, { gog: 'eyes', expr: 'shock' }) + waterFront(262) + sweat(180, 170) +
      sfx(300, 420, '꼬르륵…', { size: 50, rot: -6, color: '#5BB8E0' }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'hips', expr: 'flat' }) +
      caption('옆 레인의 아빠') + B(40, 60, '벽을 잡고\n공처럼 웅크린다.', { tail: 'bl', size: 29 }),
      pool(240) + swimHead('mulu', 70, 236, .6, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('양손은 벽, 발은 물속 벽에') + sfx(300, 140, '꼭!', { size: 52, rot: 8 }),
      underwater() + lying(250, 280, .6, { expr: 'determined', arms: 'up' }) + bubbles([[120, 200, 10], [100, 170, 7]]) +
      caption('고개 젖히고, 벽을 쭉 밀기') + speed(470, 260),
      pool(240) + swimHead('mulu', 300, 222, .6, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(220, 200) +
      sfx(260, 430, '팔은 머리 위로 쭉—', { size: 40, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '…코로 숨 내쉬고.', { tail: 'bl', size: 27 }) + B(280, 130, '흥흥!', { tail: 'br', size: 28 }),
      tipPanel(lying(250, 190, .42, { expr: 'happy' }) + bubbles([[90, 150, 10], [70, 120, 7]]),
        '물루 TIP · 배영 출발하기', '양손으로 벽을 잡고 발은 물속 벽에 붙여 웅크려요.\n고개를 뒤로 젖히며 벽을 쭉 밀고 팔은 머리 위로!\n코로 숨을 조금씩 내쉬면 물이 덜 들어가요.'),
    ] },

  // ════ EP.163 아빠의 워치 (앱: 설정 → 연동 → 워치·건강 앱 · 연결)
  { ep: '163', title: '아빠의 워치', teaser: '2km 했는데 앱엔 0m?',
    cover: { char: swimmer({ expr: 'happy', arms: 'up', gog: 'eyes' }) },
    titleArt: person('dad', { x: 440, y: 790, s: 1.35, outfit: 'casual', arms: 'face', expr: 'flat' }) + watch(800, 860, 2.4, '2,000m'),
    panels: [
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'hold', expr: 'smile' }) + person('dad', { x: 360, y: 240, s: .78, outfit: 'casual', arms: 'down', expr: 'flat' }) +
      caption('엄마의 연말 선물') + B(40, 72, '수영 워치야~', { tail: 'bl', size: 28 }),
      pool(240) + swimHead('dad', 245, 222, .66, { gog: 'eyes', expr: 'flat' }) + waterFront(262) + watch(420, 140, .8, '2,000m') +
      caption('아빠, 바로 개시') + sfx(170, 430, '2km 슥—', { size: 46, rot: -6, color: '#5BB8E0' }),
      home() + person('dad', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'phone', expr: 'flat', prop: G(PROPS.phone(68, 30, .9)) }) + sweat(330, 160) +
      B(40, 40, '물루 앱엔\n안 들어와 있다.', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, linkScreen(false), { plus: false, tabs: false }) + hands(245, 440, 1) +
      caption('설정 → 연동 → 「워치·건강 앱」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, linkScreen(true), { plus: false, tabs: false }) + hands(245, 440, 1) +
      caption('「연결」 한 번이면 끝') + sfx(410, 330, '톡!', { size: 50, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, watchBanner3('김태랑', '2,000m'), { tab: '내정보' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('앱을 열면 워치 수영이 쏙'),
      home() + momP({ x: 120, y: 240, s: .74, outfit: 'apron', arms: 'up', expr: 'happy' }) + person('dad', { x: 260, y: 240, s: .78, outfit: 'casual', arms: 'down', expr: 'proud' }) + person('mulu', { x: 400, y: 250, s: .7, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) +
      B(150, 30, '…좋네.', { tail: 'bc', size: 30 }),
      tipPanel(watch(170, 170, 1.8, '2,000m') + swimHead('dad', 340, 200, .5, { gog: 'eyes', expr: 'flat' }) + waterFront(240, .85, 330),
        '물루 TIP · 워치 연결하기', '물루 앱 설정 → 연동 → 「워치·건강 앱」 → 「연결」\n그다음부턴 앱을 열면 워치 수영을 가져와요.\n바로 받고 싶으면 내정보 「지금 가져오기」!'),
    ] },

  // ════ EP.164 귀마개 첫날
  { ep: '164', title: '귀마개 첫날', teaser: '귀에 물 들어가는 게 싫어서',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: earplug(400, 860, 3.4) + earplug(700, 860, 3.4, '#7FC9EC') + sfx(560, 1080, '쏙?', { size: 60, rot: -4 }),
    panels: [
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'worried' }) +
      caption('수영만 하면 귀가 먹먹') + B(100, 60, '귀마개 사 볼까?', { tail: 'bl', size: 29 }),
      lockers() + person('mulu', { x: 245, y: 230, s: .82, outfit: 'swim', cap: false, arms: 'face', expr: 'determined' }) + earplug(400, 160, 1.2) +
      sfx(120, 140, '꾹꾹꾹!', { size: 48, rot: -8 }),
      lockers() + person('yoonseul', { x: 245, y: 230, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'spread', expr: 'shock' }) +
      B(20, 40, '잠깐! 그렇게 깊이\n밀어 넣으면 안 돼~', { tail: 'bl', size: 25 }),
      bg('#FFF4EC') + earplug(170, 250, 2.6) + earplug(330, 250, 2.6, '#7FC9EC') +
      caption('입구를 살짝 막는 정도로') + tag(170, 430, '쏙~ ⭕') + tag(330, 430, '꾹꾹 ❌'),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      B(90, 340, '오, 먹먹하지 않아!', { tail: 'none', size: 30 }),
      showerRoom() + person('mulu', { x: 245, y: 240, s: .8, outfit: 'swim', cap: false, arms: 'hold', expr: 'smile' }) + earplug(250, 340, 1) +
      caption('다 쓰면 헹궈서 케이스에'),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + catchDog({ x: 400, y: 340, s: .55, pose: 'sit', expr: 'happy' }) +
      B(40, 40, '귀가 편하니까\n더 오래 수영했다!', { tail: 'bl', size: 27 }) + B(340, 190, '멍!', { tail: 'bc', size: 28 }),
      tipPanel(earplug(160, 180, 2) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 귀마개 쓸 때', '귀 입구를 살짝 막는 정도로만 끼워요.\n쓰고 나면 헹궈 말린 뒤 케이스에 보관!\n귀가 아프거나 먹먹함이 계속되면 진료를 받아요.'),
    ] },

  // ════ EP.165 처음엔 천천히
  { ep: '165', title: '처음엔 천천히', teaser: '100m만에 방전된 이유',
    cover: { char: swimmer({ expr: 'cry', arms: 'down', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 400, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'down', expr: 'cry' }) + person('yoonseul', { x: 740, y: 790, s: 1.3, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }),
    panels: [
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .76, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'happy' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'determined' }) +
      B(10, 40, '오늘 400m\n같이 쉬지 말고 가자!', { tail: 'bl', size: 25 }) + B(310, 130, '좋아!', { tail: 'br', size: 28 }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + speed(250, 200) +
      caption('첫 50m, 전력 질주') + sfx(160, 430, '슈슈슉!', { size: 50, rot: -6, color: '#5BB8E0' }),
      pool(240) + swimHead('mulu', 245, 230, .62, { gog: 'head', expr: 'cry' }) + waterFront(262) + sweat(320, 160) + sweat(170, 170) +
      caption('100m 지점') + B(80, 340, '헉… 헉… 방전…', { tail: 'none', size: 32 }),
      pool(240) + swimHead('yoonseul', 245, 222, .62, { gog: 'head', expr: 'wink' }) + waterFront(262) +
      B(30, 330, '처음엔 몸 푸는 속도로~\n뒤로 갈수록 올리는 거야', { tail: 'none', size: 25 }),
      bg('#F1FBF9') + paceClock(245, 250, 1.6, 0) + caption('첫 100m는 말할 수 있을 만큼 천천히'),
      pool(240) + swimHead('mulu', 160, 222, .6, { gog: 'eyes', expr: 'smile' }) + swimHead('yoonseul', 330, 222, .58, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('다시 출발, 이번엔 살살') + sfx(245, 430, '스윽— 스윽—', { size: 44, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .78, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + sparkle(100, 120, 14) +
      B(60, 40, '400m 완주!\n마지막이 제일 빨랐어!', { tail: 'bl', size: 26 }),
      tipPanel(paceClock(160, 180, .9, 0) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 긴 거리 페이스', '처음부터 빠르면 금방 숨이 차요.\n첫 100m는 몸 푸는 속도로 천천히 시작하고\n몸이 풀리면 조금씩 속도를 올려요.'),
    ] },

  // ════ EP.166 화장실 먼저
  { ep: '166', title: '화장실 먼저', teaser: '수영복 다 입었는데…',
    cover: { char: swimmer({ expr: 'worried', arms: 'down', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'worried' }) + sfx(820, 720, '어떡해!', { size: 70, rot: 10 }),
    panels: [
      lockers() + person('mulu', { x: 245, y: 230, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'determined' }) +
      caption('준비 완료!') + B(120, 60, '오늘도 가 볼까!', { tail: 'bl', size: 29 }),
      lockers() + person('mulu', { x: 245, y: 230, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'shock' }) + sweat(330, 150) +
      sfx(140, 420, '…앗, 화장실!', { size: 46, rot: -6 }),
      restroom() + person('mulu', { x: 160, y: 240, s: .78, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'cry' }) +
      B(20, 40, '젖은 수영복\n다시 벗기 힘들어…', { tail: 'bl', size: 26 }),
      restroom() + sfx(170, 280, '낑… 낑…', { size: 70, rot: -6, color: '#8A8098' }) + sweat(380, 200) + sweat(120, 220),
      lockers() + person('yoonseul', { x: 245, y: 230, s: .82, outfit: 'trend', arms: 'point', expr: 'wink' }) +
      B(20, 40, '수영복 입기 전에\n화장실 먼저 가는 거야~', { tail: 'bl', size: 25 }),
      lockers() + person('mulu', { x: 245, y: 230, s: .82, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      caption('다음 날') + B(90, 74, '화장실 먼저! 그다음 샤워!', { tail: 'bl', size: 26 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + sparkle(110, 110, 12) +
      B(80, 340, '마음 편히 1시간!', { tail: 'none', size: 32 }),
      tipPanel(swimHead('mulu', 245, 190, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 입수 전 순서', '수영복 입기 전에 화장실부터 다녀와요.\n그다음 샤워하고 수영복·수모 쓰고 입수!\n수영 중 급하면 참지 말고 다녀와요.'),
    ] },
];
