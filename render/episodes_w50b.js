// 물루의 수영일기 EP.146~152 (2026-12 둘째 주 게시분, 컷 8장)
const L = require('./w50_lib');
const { P, LINE, sh, path, ell, ln, person, catchDog, PROPS, PW, PH, caption, sfx, sweat, sparkle, bg, pool, home, lockers, street, garage, swimmer,
  B, waterFront, tipPanel, swimHead, G, bedroom, poolDeck, bigDrop, AP, AM, appPhone, hands,
  PINK, appBg, bubbles, underwater, lying, speed, zzz, calendar, entrance, arrowsWave, drops,
  handShape, crewRank3, siegeOurs, siegeMap3, crewTab3, meetList3 } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.146 손이 다 샌다
  { ep: '146', title: '손이 다 샌다', teaser: '열심히 저었는데 왜 안 나가지?',
    cover: { char: swimmer({ expr: 'worried', arms: 'spread', gog: 'eyes' }) },
    titleArt: handShape(380, 800, 2.4, false) + handShape(760, 800, 2.4, true) + sfx(570, 860, '?', { size: 100, rot: 0 }),
    panels: [
      pool(240) + swimHead('mulu', 260, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + sweat(330, 170) +
      caption('온 힘을 다해 젓는데') + sfx(245, 430, '촥촥촥촥!', { size: 46, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'cry' }) +
      B(110, 30, '왜 이렇게\n안 나가지?', { tail: 'bl', size: 29 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'hips', expr: 'flat' }) +
      caption('지나가던 아빠') + B(50, 70, '손이 다 샌다.', { tail: 'bl', size: 32 }),
      bg('#FFF4EC') + handShape(245, 300, 2.2, false) + G(ln('M150,420 q10,30 0,60 M245,430 q10,30 0,60 M340,420 q10,30 0,60', 4, '#7FC9EC')) +
      caption('물루의 손') + sfx(380, 160, '쫙!', { size: 50, rot: 10 }),
      bg('#F1FBF9') + handShape(245, 300, 2.2, true) + sparkle(120, 170, 14) + sparkle(380, 160, 12) +
      caption('아빠의 손') + B(70, 440, '손가락은 살짝 모으기', { tail: 'none', size: 27 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + speed(160, 190) +
      caption('손목은 꺾지 말고') + sfx(245, 430, '쭈욱— 쭈욱—', { size: 44, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('mulu', { x: 160, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + person('dad', { x: 360, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) +
      B(10, 30, '쭉쭉 나간다!', { tail: 'bl', size: 28 }) + B(270, 120, '…원래 그래.', { tail: 'br', size: 26 }),
      tipPanel(handShape(160, 200, 1.1, true) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 물 잡는 손 모양', '손가락은 힘 빼고 자연스럽게 살짝 모아요.\n손목은 꺾지 말고 손바닥과 팔뚝으로\n물을 뒤로 쭉 밀어 주세요.'),
    ] },

  // ════ EP.147 신기록러 탄생 (앱: 크루 탭 → 랭킹 · 🚀신기록 · 호칭 신기록러)
  { ep: '147', title: '신기록러 탄생', teaser: '빠르진 않아도, 어제보다는!',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'fist', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 440, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + sfx(820, 700, '신기록!', { size: 66, rot: 10, color: '#0E9F93' }),
    panels: [
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'hips', expr: 'wink' }) +
      caption('우리 크루의 쾌속파') + B(150, 70, '오늘도 1등~♪', { tail: 'bl', size: 28 }),
      poolDeck(400) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'sad' }) +
      B(120, 30, '난 언제쯤\n빨라지지…', { tail: 'bl', size: 29 }),
      pool(240) + swimHead('mulu', 260, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + speed(160, 190) +
      caption('50m 하나만 진심으로') + sfx(245, 430, '슝슝슝!', { size: 50, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'shock' }) +
      B(90, 30, '어?! 지난번보다\n1초 빨라!', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, crewRank3(false), { tab: '크루' }) + hands(245, 440, 1) +
      caption('크루 탭 → 「랭킹」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, crewRank3(true), { tab: '크루' }) + hands(245, 440, 1) + sparkle(100, 150, 14) + sparkle(400, 120, 12) +
      caption('🚀신기록') + sfx(410, 340, '신기록러!', { size: 40, rot: 10, color: '#0E9F93' }),
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'sparkle' }) +
      B(10, 30, '멋지다, 신기록러~', { tail: 'bl', size: 26 }) + B(250, 110, '어제의 나보다\n빠르다!', { tail: 'br', size: 25 }),
      tipPanel(swimHead('mulu', 245, 168, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(210, .85, 330) + sparkle(110, 90, 12) + sparkle(390, 80, 10),
        '물루 TIP · 나만의 호칭 찾기', '물루 앱 크루 탭 → 「랭킹」 → 🚀신기록\n🌊거리부터 🚀신기록까지 6개 부문!\n꼭 빠르지 않아도 내 호칭이 있어요.'),
    ] },

  // ════ EP.148 접영 숨은 낮게
  { ep: '148', title: '접영 숨은 낮게', teaser: '고개를 번쩍 들었더니…',
    cover: { char: swimmer({ expr: 'determined', arms: 'up', gog: 'eyes' }) },
    titleArt: person('yoonseul', { x: 440, y: 790, s: 1.35, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'fist', expr: 'determined' }) + sfx(820, 700, '낮게!', { size: 70, rot: 10 }),
    panels: [
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'fist', expr: 'determined' }) +
      caption('윤슬의 접영 연습') + B(150, 70, '오늘은 50m 접영!', { tail: 'bl', size: 27 }),
      pool(240) + swimHead('yoonseul', 245, 172, .66, { gog: 'eyes', expr: 'shock' }) + waterFront(262) +
      caption('숨 쉴 때마다 번쩍') + sfx(245, 430, '푸하!!', { size: 54, rot: -4, color: '#5BB8E0' }),
      pool(240) + swimHead('yoonseul', 245, 222, .66, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(90, 340, '엉덩이가 가라앉아…', { tail: 'none', size: 29 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'point', expr: 'flat' }) +
      caption('옆 레인의 아빠') + B(40, 70, '턱만 앞으로.\n낮게.', { tail: 'bl', size: 30 }),
      pool(240) + swimHead('yoonseul', 245, 232, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(258) +
      caption('턱을 앞으로, 수면 가까이') + sfx(245, 430, '파—', { size: 54, rot: -4, color: '#5BB8E0' }),
      pool(240) + swimHead('yoonseul', 260, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 190) + arrowsWave(245, 140) +
      sfx(245, 430, '출렁~ 쭉!', { size: 50, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'up', expr: 'sparkle' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'point', expr: 'happy' }) +
      B(10, 30, '훨씬 가벼워!', { tail: 'bl', size: 28 }) + B(260, 120, '나도 알려 줘~', { tail: 'br', size: 26 }),
      tipPanel(swimHead('yoonseul', 245, 172, .6, { gog: 'eyes', expr: 'happy' }) + waterFront(210, .85, 330) + arrowsWave(120, 110),
        '물루 TIP · 접영 숨쉬기', '숨 쉴 땐 턱만 앞으로 내밀어 낮게!\n고개를 높이 들면 엉덩이가 가라앉아요.\n숨 쉬고 나면 얼굴은 바로 물속으로.'),
    ] },

  // ════ EP.149 우리 수영장 됐다 (앱: 점령전 · 탐색 상단 🏰 · 물빛 · 🌊 우리가 차지한 수영장)
  { ep: '149', title: '우리 수영장 됐다', teaser: '크루가 같은 곳에 모이면',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 440, y: 790, s: 1.35, outfit: 'casual', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }) + bigDrop(820, 780, 70, '#7FDCE0'),
    panels: [
      entrance() + person('yoonseul', { x: 110, y: 260, s: .62, outfit: 'trend', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 245, y: 270, s: .62, outfit: 'casual', arms: 'up', expr: 'sparkle' }) + momP({ x: 380, y: 270, s: .62, outfit: 'casual', arms: 'fist', expr: 'determined' }) +
      caption('새벽물결 크루 출동') + B(150, 60, '이번 주는 다 같이 여기!', { tail: 'none', size: 25 }),
      pool(240) + swimHead('yoonseul', 110, 222, .5, { gog: 'eyes', expr: 'wink' }) + swimHead('mulu', 245, 222, .5, { gog: 'eyes', expr: 'happy' }) + momHead(380, 222, .5, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      sfx(245, 430, '첨벙첨벙!', { size: 50, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + momP({ x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'hips', expr: 'proud' }) +
      B(110, 40, '엄마도 매일 왔다~', { tail: 'bl', size: 28 }),
      bg('#F3EEFF') + calendar(245, 270, 1.8, [0, 1, 3, 4, 6]) + sparkle(80, 130, 12) + sparkle(410, 120, 12) +
      caption('일주일 동안 틈틈이'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, siegeMap3(true), { tab: '탐색', plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('탐색 탭 상단 🏰') + sfx(410, 340, '물빛!', { size: 46, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, siegeOurs(), { tab: '탐색', plus: false }) + hands(245, 440, 1) + sparkle(400, 130, 12) +
      caption('🌊 우리가 차지한 수영장'),
      poolDeck(400) + person('yoonseul', { x: 110, y: 230, s: .62, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'up', expr: 'sparkle' }) + person('mulu', { x: 245, y: 230, s: .62, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + momP({ x: 380, y: 230, s: .62, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) +
      B(110, 40, '우리 수영장 됐다!!', { tail: 'none', size: 30 }),
      tipPanel(bigDrop(150, 200, 46, '#7FDCE0') + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 우리 크루 수영장 보기', '물루 앱 탐색 탭 상단 🏰 → 「🏰 점령전 모드」\n물빛은 우리 크루가 그 수영장에 쌓은 점수.\n「🌊 우리가 차지한 수영장」에서 확인해요!'),
    ] },

  // ════ EP.150 물 꿀꺽
  { ep: '150', title: '물 꿀꺽', teaser: '숨 쉬다 그만 한 모금',
    cover: { char: swimmer({ expr: 'shock', arms: 'face', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 440, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'shock' }) + sfx(820, 700, '꿀꺽!', { size: 76, rot: 10, color: '#E07A5F' }),
    panels: [
      pool(240) + swimHead('mulu', 260, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) + speed(160, 190) +
      caption('신나게 자유형') + sfx(245, 430, '촥! 촥!', { size: 50, rot: -4, color: '#5BB8E0' }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'shock' }) + waterFront(262) +
      caption('숨 쉬는 순간 물결이') + sfx(245, 140, '꿀꺽!!', { size: 60, rot: -6, color: '#E07A5F' }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) + sweat(170, 180, .8) +
      B(110, 340, '콜록! 콜록!', { tail: 'none', size: 34 }),
      pool(240) + swimHead('mulu', 420, 222, .6, { gog: 'head', expr: 'worried' }) + waterFront(262) +
      caption('일단 멈추고 벽 잡기') + B(70, 340, '하… 후…', { tail: 'none', size: 32 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'smile' }) +
      B(30, 30, '숨 쉬기 전에 물속에서\n먼저 다 내쉬어 봐~', { tail: 'bl', size: 25 }),
      underwater() + lying(260, 300, .6, { expr: 'smile' }) + bubbles([[120, 260, 12], [95, 225, 9], [80, 192, 6], [70, 165, 4]]) +
      caption('물속에서 음— 내쉬고'),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + sparkle(110, 120, 12) +
      B(60, 340, '물 밖에선 파! 짧게', { tail: 'none', size: 30 }),
      tipPanel(swimHead('mulu', 245, 168, .62, { gog: 'eyes', expr: 'smile' }) + waterFront(210, .85, 330) + bubbles([[110, 140, 10], [130, 110, 7]]),
        '물루 TIP · 물을 삼켰을 때', '당황하지 말고 멈춰서 벽을 잡고 서요.\n기침으로 물을 내보내고 숨을 고른 뒤 다시!\n기침·숨 불편이 계속되면 진료를 받아요.'),
    ] },

  // ════ EP.151 혼자는 심심해 (앱: 수모임 · 🏊 수모임 둘러보기 · 함께 수영해요 🏊)
  { ep: '151', title: '혼자는 심심해', teaser: '크루가 다 바쁜 일요일',
    cover: { char: swimmer({ expr: 'sad', arms: 'down', gog: 'head' }) },
    titleArt: person('mulu', { x: 440, y: 790, s: 1.35, outfit: 'casual', arms: 'phone', expr: 'smile', prop: G(PROPS.phone(68, 30, 1.1)) }) + sfx(820, 700, '같이 가요!', { size: 56, rot: 10 }),
    panels: [
      home() + person('mulu', { x: 220, y: 240, s: .84, outfit: 'hoodie', arms: 'down', expr: 'sad' }) + catchDog({ x: 400, y: 340, s: .55, pose: 'sit', expr: 'normal' }) +
      caption('일요일 아침') + B(60, 70, '다들 바쁘대…', { tail: 'bl', size: 30 }),
      appBg() + appPhone(145, 92, 1.0, crewTab3(), { tab: '크루' }) + hands(245, 440, 1) +
      caption('크루 탭 「🏊 수모임 둘러보기」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, meetList3(0), { tab: '크루' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「함께 수영해요 🏊」') + sfx(410, 340, '이거다!', { size: 44, rot: 10, color: '#0E9F93' }),
      entrance('해오름 수영장') + person('mulu', { x: 245, y: 270, s: .72, outfit: 'casual', arms: 'face', expr: 'worried' }) + sweat(310, 230) +
      caption('처음 만나는 사람들…') + sfx(400, 250, '두근두근', { size: 38, rot: 10, color: '#E07A5F' }),
      poolDeck(400) + person('pro', { x: 150, y: 220, s: .74, outfit: 'trunks', cap: true, gog: 'head', arms: 'wave', expr: 'smile' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'wave', expr: 'happy' }) +
      B(10, 30, '어서 와요~\n천천히 1km 모임!', { tail: 'bl', size: 25 }) + B(280, 120, '반가워요!', { tail: 'br', size: 26 }),
      pool(240) + swimHead('pro', 140, 222, .56, { gog: 'eyes', expr: 'happy' }) + swimHead('mulu', 330, 222, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('같은 속도로 천천히') + sfx(245, 430, '슝~ 슝~', { size: 48, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('pro', { x: 150, y: 220, s: .74, outfit: 'trunks', cap: true, gog: 'head', arms: 'hips', expr: 'smile' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) +
      B(10, 30, '다음 주에 또 봐요~', { tail: 'bl', size: 25 }) + B(250, 120, '혼자보다\n금방 끝났다!', { tail: 'br', size: 25 }),
      tipPanel(swimHead('mulu', 170, 180, .5, { gog: 'eyes', expr: 'happy' }) + swimHead('pro', 330, 180, .5, { gog: 'eyes', expr: 'smile' }) + waterFront(220, .85, 330),
        '물루 TIP · 같이 갈 사람 찾기', '물루 앱 크루 탭 → 「🏊 수모임 둘러보기」\n「함께 수영해요 🏊」에서 맞는 모임 고르기.\n처음 만나면 내 속도를 먼저 알려 주세요.'),
    ] },

  // ════ EP.152 수영 없는 날
  { ep: '152', title: '수영 없는 날', teaser: '쉬는 것도 훈련이라고?',
    cover: { char: swimmer({ expr: 'sleepy', arms: 'down', gog: 'head' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'hoodie', arms: 'up', expr: 'happy' }) + catchDog({ x: 800, y: 880, s: 1.1, pose: 'run', expr: 'happy' }),
    panels: [
      bedroom() + person('mulu', { x: 220, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'worried' }) +
      caption('쉬기로 한 월요일') + B(40, 70, '수영 안 가면\n불안해…', { tail: 'bl', size: 28 }),
      garage() + person('dad', { x: 245, y: 240, s: .82, outfit: 'coverall', arms: 'hips', expr: 'flat' }) +
      B(40, 120, '쉬는 것도\n훈련이다.', { tail: 'bl', size: 30 }),
      garage() + person('mulu', { x: 140, y: 250, s: .74, outfit: 'hoodie', arms: 'face', expr: 'shock' }) + person('dad', { x: 360, y: 240, s: .78, outfit: 'coverall', arms: 'point', expr: 'flat', flip: true }) +
      B(200, 110, '근육은 쉬는 동안\n튼튼해진다.', { tail: 'br', size: 25 }),
      street() + person('mulu', { x: 200, y: 240, s: .8, outfit: 'hoodie', arms: 'down', expr: 'happy' }) + catchDog({ x: 380, y: 350, s: .55, pose: 'run', expr: 'happy' }) +
      caption('대신 캐치랑 산책') + B(330, 180, '멍!', { tail: 'bc', size: 28 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'up', expr: 'smile' }) + sparkle(100, 140, 12) + sparkle(390, 130, 12) +
      caption('가볍게 쭉쭉 스트레칭'),
      bedroom(true) + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'down', expr: 'sleepy' }) + zzz(350, 150) +
      caption('그리고 일찍 쿨쿨'),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + sparkle(110, 120, 12) + sparkle(390, 110, 12) +
      caption('다음 날') + B(100, 340, '몸이 가벼워!', { tail: 'none', size: 32 }),
      tipPanel(swimHead('mulu', 245, 168, .62, { gog: 'head', expr: 'happy' }) + waterFront(210, .85, 330) + zzz(360, 110, .8),
        '물루 TIP · 쉬는 날 보내기', '근육은 쉬는 동안 회복하고 튼튼해져요.\n쉬는 날엔 가볍게 걷기·스트레칭, 푹 자기!\n통증이 며칠 계속되면 진료를 받아요.'),
    ] },
];
