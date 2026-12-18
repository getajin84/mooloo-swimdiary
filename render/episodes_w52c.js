// 물루의 수영일기 EP.195~201 (2026-12 넷째 주 게시분, 컷 8장)
const L = require('./w52_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed, cafe, shop, kitchen,
  ln, tag, heart, gogglesC, rxGoggles, fist, handShape, kick, calendar, tree,
  myInfo2, decoWinter, myInfo3, yearRec3 } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.195 숨은 반쪽만
  { ep: '195', title: '숨은 반쪽만', teaser: '숨 쉴 때마다 가라앉아',
    cover: { char: swimmer({ expr: 'worried', arms: 'wave', gog: 'eyes' }) },
    titleArt: gogglesC(420, 880, 3) + sfx(420, 1040, '반쪽은 물속!', { size: 50, rot: -4 }) + person('yoonseul', { x: 790, y: 800, s: 1.15, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'wink' }),
    panels: [
      pool(240) + swimHead('mulu', 245, 196, .66, { gog: 'eyes', expr: 'shock' }) + waterFront(262) +
      caption('자유형 숨쉬기') + sfx(245, 430, '푸하— 고개 번쩍!', { size: 44, rot: -6, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 245, 236, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(50, 340, '숨 쉬면 다리가 쑥…', { tail: 'none', size: 30 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'wink' }) +
      B(20, 40, '고개는 옆으로만!\n수경 반쪽은 물속에~', { tail: 'bl', size: 26 }),
      pool(240) + `<g transform="translate(245,230) rotate(-70)">${L.person('mulu', { s: .6, outfit: 'swim', cap: true, gog: 'eyes', expr: 'smile', body: false })}</g>` + waterFront(250) +
      caption('한쪽 눈은 물속, 입만 쏙'),
      underwater() + lying(250, 300, .6, { expr: 'determined', arms: 'wave' }) + bubbles([[440, 250, 10], [455, 220, 7]]) +
      caption('머리는 쭉 펴진 그대로'),
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 200) +
      sfx(245, 430, '쓱— 후— 쓱—', { size: 50, rot: -4, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 150, 222, .56, { gog: 'eyes', expr: 'wink' }) + waterFront(262) + sparkle(245, 110, 14) +
      B(50, 340, '다리가 안 가라앉아!', { tail: 'none', size: 30 }),
      tipPanel(gogglesC(150, 200, 1.2) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 자유형 숨, 고개는 옆으로', '자유형 숨은 고개를 옆으로만 돌려요.\n수경 한쪽은 물속에 남겨 두는 느낌으로!\n고개를 들면 다리가 가라앉아요.'),
    ] },

  // ════ EP.196 엄마는 안 보여
  { ep: '196', title: '엄마는 안 보여', teaser: '안경 벗으면 다 흐릿해',
    cover: { char: swimmer({ expr: 'shock', arms: 'spread', gog: 'eyes' }) },
    titleArt: rxGoggles(420, 880, 3) + momP({ x: 780, y: 800, s: 1.2, outfit: 'swim', cap: true, gog: 'head', arms: 'wave', expr: 'happy' }),
    panels: [
      pool(240) + momHead(245, 222, .66, { gog: 'eyes', expr: 'worried' }) + waterFront(262) +
      caption('엄마의 고민') + B(60, 340, '벽이 어디야~?', { tail: 'none', size: 30 }),
      poolDeck(400) + momP({ x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'spread', expr: 'worried' }) + sweat(320, 140) +
      B(20, 40, '안경 벗으면\n다 흐릿해…', { tail: 'bl', size: 28 }),
      lockers() + person('yoonseul', { x: 245, y: 230, s: .82, outfit: 'trend', arms: 'point', expr: 'sparkle' }) +
      B(20, 40, '어머니, 도수 수경\n써 보세요!', { tail: 'bl', size: 27 }),
      bg('#F1FBF9') + rxGoggles(245, 260, 3) + caption('렌즈에 도수가 들어간 수경'),
      shop() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'point', expr: 'happy' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'down', expr: 'smile' }) +
      caption('수영용품점') + B(10, 70, '도수는 어떻게\n골라요?', { tail: 'bl', size: 27 }) + B(280, 150, '물어보면 돼!', { tail: 'br', size: 25 }),
      pool(240) + momHead(245, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + sparkle(110, 110, 14) + sparkle(390, 100, 12) +
      B(50, 340, '타일 줄이 다 보여!', { tail: 'none', size: 30 }),
      lockers() + momP({ x: 150, y: 230, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + person('mulu', { x: 360, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '렌즈 끼고 할까\n했는데 다행이다~', { tail: 'bl', size: 25 }),
      tipPanel(rxGoggles(160, 200, 1.4) + momHead(340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 눈이 나쁠 때', '눈이 나쁘면 도수 수경을 써 보세요.\n콘택트렌즈를 끼고 수영하는 건 피해요.\n도수는 판매처나 안경점에 물어 골라요.'),
    ] },

  // ════ EP.197 주먹 쥐고 헤엄
  { ep: '197', title: '주먹 쥐고 헤엄', teaser: '손 없이 어떻게 가?',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: fist(420, 880, 2.6) + person('dad', { x: 780, y: 800, s: 1.2, outfit: 'trunks', arms: 'fist', expr: 'flat' }),
    panels: [
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'fist', expr: 'flat' }) +
      caption('아빠의 숙제') + B(40, 70, '주먹 쥐고\n25m 가 봐라.', { tail: 'bl', size: 30 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'shock' }) + waterFront(262) + fist(400, 160, .6) +
      B(60, 340, '손 없이 어떻게 가?!', { tail: 'none', size: 29 }),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      sfx(245, 430, '허우적…', { size: 54, rot: -6, color: '#3F8FB8' }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'point', expr: 'flat' }) +
      B(20, 40, '팔뚝으로 물을\n밀어 봐라.', { tail: 'bl', size: 30 }),
      underwater() + lying(250, 300, .6, { expr: 'determined', arms: 'wave' }) + fist(330, 200, .5) + bubbles([[440, 250, 10], [455, 220, 7]]) +
      caption('손목부터 팔꿈치까지 넓게'),
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + handShape(400, 150, .6, true) +
      caption('25m 뒤, 손을 펴니') + sfx(200, 430, '물이 한가득!', { size: 46, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'proud' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) +
      B(250, 50, '손이 노 같아!', { tail: 'br', size: 28 }),
      tipPanel(fist(140, 200, .9) + handShape(240, 200, .6, true) + swimHead('mulu', 370, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 주먹 쥐고 자유형', '주먹을 쥐고 자유형을 하면 손바닥 대신\n팔뚝으로 물을 미는 감각이 생겨요.\n25m 주먹 → 25m 손 펴고, 차이를 느껴 봐요.'),
    ] },

  // ════ EP.198 아바타도 연말 모드 (앱: 내정보 → 꾸미기)
  { ep: '198', title: '아바타도 연말 모드', teaser: '송년회 가기 전에',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.3, outfit: 'casual', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }) + tree(780, 860, 1.6),
    panels: [
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'hold', expr: 'happy' }) + L.scarfProp(245, 250, .9) +
      caption('크루 송년회 가는 날') + B(40, 70, '목도리 하고~', { tail: 'bl', size: 29 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(40, 40, '내 아바타는\n아직 여름이네?', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, myInfo2(false, 1), { tab: '내정보' }) + hands(245, 440, 1) +
      caption('내정보 → 「꾸미기」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, decoWinter(false), { tab: '내정보', plus: false }) + hands(245, 440, 1) +
      caption('소품 고르기') + sfx(410, 330, '뭐 하지?', { size: 40, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, decoWinter(true), { tab: '내정보', plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('모자랑 목도리 딱!'),
      L.restaurant() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'point', expr: 'sparkle' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'wave', expr: 'happy' }) +
      caption('송년회') + B(10, 70, '아바타랑\n커플룩이야?', { tail: 'bl', size: 27 }),
      L.restaurant() + person('mulu', { x: 245, y: 250, s: .82, outfit: 'casual', arms: 'up', expr: 'sparkle' }) + heart(380, 150, 1.4) +
      B(40, 40, '아바타도 나도\n연말 모드!', { tail: 'bl', size: 28 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 아바타 꾸미기', '물루 앱 내정보 → 「꾸미기」\n아바타 소품을 골라 오늘 기분을 담아요.\n바꾼 모습은 내정보에 바로 보여요.'),
    ] },

  // ════ EP.199 벽 잡고 발차기
  { ep: '199', title: '벽 잡고 발차기', teaser: '엄마의 발차기 숙제',
    cover: { char: swimmer({ expr: 'determined', arms: 'up', gog: 'eyes' }) },
    titleArt: momP({ x: 420, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'forward', expr: 'determined' }) + sfx(800, 720, '파닥파닥!', { size: 60, rot: 10 }),
    panels: [
      pool(240) + momHead(245, 222, .66, { gog: 'eyes', expr: 'worried' }) + waterFront(262) +
      caption('엄마의 고민') + B(60, 340, '발차기가 엉망이야…', { tail: 'none', size: 29 }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .78, outfit: 'swim', cap: true, gog: 'head', arms: 'point', expr: 'happy' }) +
      B(30, 40, '벽 잡고 발차기만\n먼저 해 보자!', { tail: 'bl', size: 27 }),
      pool(240) + momHead(90, 230, .56, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + kick(260, 280, .7) +
      caption('벽 잡고 팔은 쭉, 몸은 띄우기'),
      pool(240) + momHead(90, 240, .56, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(150, 180) +
      sfx(300, 430, '첨벙첨벙첨벙!', { size: 46, rot: -6, color: '#3F8FB8' }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .78, outfit: 'swim', cap: true, gog: 'head', arms: 'down', expr: 'smile' }) +
      B(20, 40, '얼굴은 물에 넣고\n작고 빠르게~', { tail: 'bl', size: 27 }),
      pool(240) + momHead(90, 250, .56, { gog: 'eyes', expr: 'smile' }) + waterFront(262) + bubbles([[260, 260, 10], [300, 255, 7], [340, 262, 9]]) +
      sfx(260, 430, '보글보글~', { size: 50, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + momP({ x: 150, y: 220, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '다리가 떴어!', { tail: 'bl', size: 28 }) + B(300, 130, '최고!', { tail: 'br', size: 28 }),
      tipPanel(momHead(170, 190, .5, { gog: 'eyes', expr: 'happy' }) + swimHead('mulu', 330, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 벽 잡고 발차기', '벽을 잡고 팔을 쭉 뻗어 몸을 띄워요.\n얼굴은 물에 넣고 허벅지부터 작고 빠르게!\n숨이 차면 고개 들고 쉬었다 다시.'),
    ] },

  // ════ EP.200 엄마의 첫 해 (앱: 내정보 → 내 한 해 기록)
  { ep: '200', title: '엄마의 첫 해', teaser: '수영 시작하고 처음 맞는 연말',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'up', gog: 'eyes' }) },
    titleArt: momP({ x: 400, y: 800, s: 1.25, outfit: 'apron', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }) + person('mulu', { x: 740, y: 800, s: 1.2, outfit: 'hoodie', arms: 'up', expr: 'happy' }),
    panels: [
      kitchen() + momP({ x: 245, y: 220, s: .82, outfit: 'apron', arms: 'face', expr: 'smile' }) +
      caption('한 해의 끝') + B(40, 70, '올해 수영\n몇 번 갔더라?', { tail: 'bl', size: 29 }),
      kitchen() + momP({ x: 150, y: 220, s: .76, outfit: 'apron', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, .9)) }) + person('mulu', { x: 360, y: 240, s: .74, outfit: 'hoodie', arms: 'point', expr: 'happy' }) +
      B(250, 40, '앱에 다 있어!', { tail: 'br', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, myInfo3(0).replace('김물루', '엄마'), { tab: '내정보' }) + hands(245, 440, 1) +
      caption('내정보 → 「내 한 해 기록」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, yearRec3('엄마', '58일', '41km', '해오름'), { tab: '내정보' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      sfx(410, 340, '58일!', { size: 46, rot: 10, color: '#0E9F93' }),
      kitchen() + momP({ x: 245, y: 220, s: .82, outfit: 'apron', arms: 'up', expr: 'sparkle' }) +
      B(40, 40, '킥판 잡던 내가\n41km?!', { tail: 'bl', size: 29 }),
      home() + person('dad', { x: 150, y: 240, s: .78, outfit: 'casual', arms: 'down', expr: 'proud' }) + momP({ x: 360, y: 240, s: .78, outfit: 'apron', arms: 'hold', expr: 'happy' }) +
      B(10, 40, '…올해 제일\n잘한 일이네.', { tail: 'bl', size: 27 }),
      home() + momP({ x: 150, y: 240, s: .74, outfit: 'apron', arms: 'up', expr: 'happy' }) + person('mulu', { x: 330, y: 250, s: .7, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + catchDog({ x: 440, y: 350, s: .5, pose: 'sit', expr: 'happy' }) +
      B(40, 40, '내년 목표는 70일!', { tail: 'none', size: 29 }),
      tipPanel(calendar(150, 160, .8, [1, 3, 6, 8, 10]) + momHead(340, 200, .5, { gog: 'eyes', expr: 'sparkle' }) + waterFront(240, .85, 330),
        '물루 TIP · 한 해 돌아보기', '물루 앱 내정보 → 「내 한 해 기록」\n올해 수영한 날과 거리, 가장 많이 간 곳까지!\n한 해를 돌아보고 새해 목표를 정해 봐요.'),
    ] },

  // ════ EP.201 지치면 누워요
  { ep: '201', title: '지치면 누워요', teaser: '레인 한가운데서 숨이 찰 때',
    cover: { char: swimmer({ expr: 'sleepy', arms: 'spread', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'spread', expr: 'sleepy' }) + sfx(820, 720, '후—', { size: 80, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('올해 마지막 500m 도전') + B(80, 340, '쉬지 않고 간다!', { tail: 'none', size: 30 }),
      pool(240) + swimHead('mulu', 245, 230, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 160) + sweat(170, 170) +
      caption('레인 한가운데') + B(60, 340, '헉… 숨이…', { tail: 'none', size: 32 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'worried' }) +
      B(20, 40, '뒤집어서 등으로\n누워! 천천히~', { tail: 'bl', size: 27 }),
      underwater() + `<g transform="translate(250,200) rotate(-90)">${L.person('mulu', { s: .6, outfit: 'swim', cap: true, gog: 'eyes', arms: 'spread', expr: 'sleepy' })}</g>` +
      caption('팔다리 넓게, 둥실~'),
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'head', expr: 'sleepy' }) + waterFront(262) +
      caption('천장 보며 숨 고르기') + sfx(245, 430, '후— 하—', { size: 54, rot: -4, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 420, 222, .58, { gog: 'head', expr: 'smile' }) + waterFront(262) +
      caption('살살 레인 끝으로') + B(40, 340, '벽 도착, 조금 쉬자', { tail: 'none', size: 29 }),
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .76, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '당황 안 했네!', { tail: 'bl', size: 28 }) + B(290, 130, '누우니까 살았어~', { tail: 'br', size: 24 }),
      tipPanel(lying(250, 190, .42, { expr: 'sleepy', arms: 'spread' }),
        '물루 TIP · 물에서 지쳤을 때', '지치면 몸을 뒤집어 등으로 누워 떠요.\n팔다리를 넓게 벌리고 천천히 숨 고르기!\n괜찮아지면 레인 끝으로 천천히 가서 쉬어요.'),
    ] },
];
