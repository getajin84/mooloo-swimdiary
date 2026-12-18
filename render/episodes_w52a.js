// 물루의 수영일기 EP.181~187 (2026-12 넷째 주 게시분, 컷 8장)
const L = require('./w52_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed, cafe, shop,
  ln, tag, heart, giftBox, tree, santaHat, towelS, gogglesC, ear, laneTop, deepSide, deepEnd,
  recordDetail3, recordDone4, missionScreen, chalMonth } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.181 빙글빙글 한 방향
  { ep: '181', title: '빙글빙글 한 방향', teaser: '한 레인에 네 명이 되면',
    cover: { char: swimmer({ expr: 'worried', arms: 'spread', gog: 'eyes' }) },
    titleArt: G(`<g transform="translate(540,880) scale(2)">${L.path('M60,80 V-40 Q60,-70 30,-70 H-30 Q-60,-70 -60,-40 V80', 'none', { lw: 6 })}${L.path('M50,-20 l10,-20 l10,20', 'none', { lw: 6 })}</g>`) + sfx(540, 1100, '오른쪽으로~', { size: 54, rot: -4 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('연말, 붐비는 저녁 수영') + B(60, 340, '오늘은 사람이 많네~', { tail: 'none', size: 29 }),
      pool(240) + swimHead('mulu', 200, 222, .58, { gog: 'eyes', expr: 'shock' }) + swimHead('yoonseul', 290, 222, .56, { gog: 'eyes', expr: 'shock' }) + waterFront(262) +
      sfx(245, 430, '앗, 정면!', { size: 56, rot: -6 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'wink' }) +
      B(20, 40, '사람이 많을 땐\n오른쪽으로 붙어서 돌아~', { tail: 'bl', size: 25 }),
      laneTop(4) + caption('한 방향으로 빙글빙글'),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('벽에선 가운데를 비워 두고') + sfx(200, 430, '턴~', { size: 56, rot: -6, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 120, 222, .56, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 260, 222, .54, { gog: 'eyes', expr: 'happy' }) + momHead(390, 222, .54, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      B(60, 340, '네 명인데도 술술!', { tail: 'none', size: 30 }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .78, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + sparkle(100, 120, 14) +
      B(60, 40, '붐벼도 안 부딪쳤다!', { tail: 'bl', size: 28 }),
      tipPanel(swimHead('mulu', 170, 190, .5, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 330, 190, .5, { gog: 'eyes', expr: 'wink' }) + waterFront(230, .85, 330),
        '물루 TIP · 붐비는 레인에서', '한 레인에 여럿이면 오른쪽에 붙어 한 방향으로 돌아요.\n벽에선 가운데를 비워 두고 턴!\n수영장 안내가 따로 있으면 그 안내를 따라요.'),
    ] },

  // ════ EP.182 엄마의 첫 1km (앱: 수영 기록 등록 · ✏️ 상세 · 기록 완료)
  { ep: '182', title: '엄마의 첫 1km', teaser: '이건 꼭 남겨야 해!',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'up', gog: 'eyes' }) },
    titleArt: momP({ x: 400, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + sfx(780, 720, '1km!', { size: 90, rot: 10 }),
    panels: [
      pool(240) + momHead(245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('엄마의 40번째 왕복') + sfx(245, 430, '하나만 더…!', { size: 50, rot: -6, color: '#3F8FB8' }),
      poolDeck(400) + momP({ x: 150, y: 220, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + sparkle(250, 100, 14) +
      caption('처음으로 1km!') + B(270, 80, '엄마 최고!', { tail: 'br', size: 27 }),
      lockers() + momP({ x: 245, y: 230, s: .82, outfit: 'apron', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(40, 40, '이건 자세히\n남겨야 해!', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, recordDetail3('25m', '20', '42분'), { plus: false }) + hands(245, 440, 1) +
      caption('「수영 기록 등록」 → ✏️ 상세'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, recordDone4('1,000m', '4\'12"/100m', 25, '해오름 수영장', 57), { plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「기록 완료」'),
      lockers() + momP({ x: 150, y: 230, s: .76, outfit: 'apron', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) + person('mulu', { x: 360, y: 230, s: .74, outfit: 'casual', arms: 'point', expr: 'happy' }) +
      B(10, 40, '이전보다\n25% 더 멀리래!', { tail: 'bl', size: 26 }) + B(300, 150, '57위!', { tail: 'br', size: 28 }),
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'hips', expr: 'proud' }) + person('dad', { x: 360, y: 240, s: .78, outfit: 'casual', arms: 'down', expr: 'flat' }) +
      B(10, 40, '여보, 나 1km!', { tail: 'bl', size: 28 }) + B(260, 140, '…잘했네.', { tail: 'br', size: 28 }),
      tipPanel(momHead(170, 190, .5, { gog: 'eyes', expr: 'sparkle' }) + swimHead('mulu', 330, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 자세하게 기록하기', '물루 앱 「수영 기록 등록」 → ✏️ 상세\n레인 길이·왕복 수·시간을 넣으면 「기록 완료」!\n「이전보다 N% 더 멀리」로 얼마나 늘었는지 봐요.'),
    ] },

  // ════ EP.183 평영 숨은 살짝
  { ep: '183', title: '평영 숨은 살짝', teaser: '고개를 들수록 가라앉는다',
    cover: { char: swimmer({ expr: 'shock', arms: 'spread', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'spread', expr: 'shock' }) + sfx(820, 720, '푸하!', { size: 80, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 200, .66, { gog: 'eyes', expr: 'shock' }) + waterFront(262) +
      caption('평영 숨쉬기') + sfx(245, 430, '푸하— 크게!', { size: 50, rot: -6, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 245, 240, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(60, 340, '왜 자꾸 가라앉지…', { tail: 'none', size: 30 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'hips', expr: 'flat' }) +
      caption('옆 레인의 아빠') + B(40, 70, '고개를 너무\n높이 든다.', { tail: 'bl', size: 30 }),
      pool(240) + swimHead('mulu', 160, 200, .58, { gog: 'eyes', expr: 'shock' }) + swimHead('mulu', 340, 226, .58, { gog: 'eyes', expr: 'smile' }) + waterFront(262) +
      tag(160, 330, '❌') + tag(340, 330, '⭕') + caption('턱만 살짝, 앞을 보며'),
      underwater() + lying(250, 300, .6, { expr: 'determined' }) + bubbles([[440, 250, 10], [455, 220, 7]]) +
      caption('쉬고 나면 이마부터 쏙') + speed(120, 260),
      pool(240) + swimHead('mulu', 245, 228, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 200) +
      sfx(245, 430, '쓱— 쭉—', { size: 54, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '…그래, 그거다.', { tail: 'bl', size: 27 }) + B(290, 130, '앗싸!', { tail: 'br', size: 28 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'smile' }) + waterFront(230, .85, 330),
        '물루 TIP · 평영 숨쉬기', '평영 숨은 턱을 살짝 들어 앞을 보며 쉬어요.\n고개를 너무 높이 들면 다리가 가라앉아요.\n숨 쉬고 나면 바로 이마를 물에 넣어 쭉!'),
    ] },

  // ════ EP.184 미션은 200m (앱: 챌린지 탭 → 🌱 오늘의 미션)
  { ep: '184', title: '미션은 200m', teaser: '연말이라 바빠도 딱 하나',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.3, outfit: 'office', arms: 'phone', expr: 'determined', prop: G(PROPS.phone(68, 30, 1.1)) }) + sfx(800, 720, '200m만!', { size: 64, rot: 10 }),
    panels: [
      L.office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'face', expr: 'cry' }) + sweat(330, 160) +
      caption('연말 마감 주간') + B(60, 70, '오늘도 야근…', { tail: 'bl', size: 30 }),
      L.office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(40, 40, '수영은 오늘\n못 가려나…', { tail: 'bl', size: 29 }),
      appBg() + appPhone(145, 92, 1.0, missionScreen(false), { tab: '챌린지' }) + hands(245, 440, 1) +
      caption('챌린지 탭 → 「🌱 오늘의 미션」'),
      L.office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'fist', expr: 'determined' }) + sparkle(100, 120, 14) +
      B(60, 40, '200m면 20분!\n갈 수 있다!', { tail: 'bl', size: 29 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('밤 9시, 딱 8번 왕복') + sfx(245, 430, '하나, 둘… 여덟!', { size: 44, rot: -4, color: '#3F8FB8' }),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, missionScreen(true), { tab: '챌린지' }) + hands(245, 440, 1) + sparkle(100, 150, 14) + sparkle(400, 120, 12) +
      caption('미션 완료!'),
      home() + person('mulu', { x: 200, y: 240, s: .8, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + catchDog({ x: 390, y: 340, s: .58, pose: 'sit', expr: 'happy' }) +
      B(20, 40, '짧아도\n오늘 해냈다!', { tail: 'bl', size: 28 }) + B(340, 190, '멍!', { tail: 'bc', size: 28 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 바쁜 날엔 오늘의 미션', '물루 앱 챌린지 탭 → 「🌱 오늘의 미션」\n바쁜 날엔 작은 미션 하나로도 충분해요.\n완료하면 물루💧도 쌓여요.'),
    ] },

  // ════ EP.185 산타 물루의 선물
  { ep: '185', title: '산타 물루의 선물', teaser: '수영 친구에게 뭘 주지?',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: tree(380, 860, 1.8) + person('mulu', { x: 740, y: 800, s: 1.2, outfit: 'casual', arms: 'hold', expr: 'happy' }) + santaHat(740, 650, 1.3) + giftBox(740, 1000, .9),
    panels: [
      home() + tree(380, 330, .9) + person('mulu', { x: 180, y: 240, s: .8, outfit: 'casual', arms: 'face', expr: 'worried' }) +
      caption('크리스마스 일주일 전') + B(40, 70, '윤슬 선물\n뭐 사지?', { tail: 'bl', size: 29 }),
      shop() + person('mulu', { x: 160, y: 240, s: .8, outfit: 'casual', arms: 'point', expr: 'sparkle' }) +
      B(250, 60, '이 수영복\n예쁘다!', { tail: 'bl', size: 28 }),
      shop() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'face', expr: 'shock' }) + sweat(330, 160) +
      B(40, 40, '근데 윤슬 사이즈\n모르는데…?', { tail: 'bl', size: 27 }),
      home() + momP({ x: 245, y: 240, s: .86, outfit: 'apron', arms: 'point', expr: 'smile' }) +
      B(30, 40, '매일 쓰는 소품이\n제일 반가운 법이야~', { tail: 'bl', size: 26 }),
      bg('#FFF4EC') + gogglesC(130, 200, 1.4) + towelS(330, 210, 1) + L.pouch(240, 380, 1.1) +
      caption('사이즈 걱정 없는 소품!') + sparkle(420, 120, 12),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'hold', expr: 'sparkle' }) + giftBox(150, 380, .5) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'wave', expr: 'happy' }) + santaHat(360, 150, .6) +
      caption('크리스마스') + B(10, 70, '방수 파우치!\n딱 필요했어!', { tail: 'bl', size: 26 }),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'wave', expr: 'wink' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'hold', expr: 'sparkle' }) + giftBox(360, 380, .5, '#7FC9EC') + heart(250, 160, 1.4) +
      B(10, 40, '나도 준비했지~', { tail: 'bl', size: 27 }),
      tipPanel(giftBox(160, 200, .9) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 수영 친구 선물', '수영 친구 선물엔 사이즈 걱정 없는 소품!\n수경 케이스·빨리 마르는 수건·방수 파우치처럼\n매일 쓰는 것이 제일 반가워요.'),
    ] },

  // ════ EP.186 접영 팔은 동시에
  { ep: '186', title: '접영 팔은 동시에', teaser: '한 팔씩 돌리면 안 되나?',
    cover: { char: swimmer({ expr: 'determined', arms: 'up', gog: 'eyes' }) },
    titleArt: person('yoonseul', { x: 420, y: 790, s: 1.35, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'spread', expr: 'wink' }) + sfx(820, 720, '휙—!', { size: 80, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('접영 연습') + B(80, 340, '팔 돌리기 시작!', { tail: 'none', size: 30 }),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      sfx(245, 430, '왼… 오른… 엉망…', { size: 44, rot: -6, color: '#3F8FB8' }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'worried' }) +
      B(20, 40, '접영은 두 팔을\n동시에 넘겨야 해~', { tail: 'bl', size: 27 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'spread', expr: 'happy' }) +
      caption('물 위로는 낮고 넓게') + sfx(245, 120, '휙—!', { size: 60, rot: -6 }),
      underwater() + lying(250, 300, .6, { expr: 'determined', arms: 'up' }) + bubbles([[440, 250, 10], [455, 220, 7]]) +
      caption('양손 같이 물속으로 쏙'),
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 200) +
      sfx(245, 430, '하나— 둘— 휙!', { size: 46, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .76, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) +
      B(10, 40, '접영 같았어!', { tail: 'bl', size: 28 }) + B(290, 140, '진짜?!', { tail: 'br', size: 28 }),
      tipPanel(swimHead('yoonseul', 170, 190, .5, { gog: 'eyes', expr: 'wink' }) + swimHead('mulu', 330, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 접영 팔 돌리기', '접영 팔은 두 팔을 동시에 앞으로 넘겨요.\n물 위로는 낮고 넓게, 힘 빼고 휙!\n한 팔씩 엇갈리면 천천히 다시 맞춰요.'),
    ] },

  // ════ EP.187 바닥 터치 도전
  { ep: '187', title: '바닥 터치 도전', teaser: '깊이 내려가니 귀가 꾹',
    cover: { char: swimmer({ expr: 'determined', arms: 'down', gog: 'eyes' }) },
    titleArt: ear(420, 860, 3) + sfx(760, 820, '꾹…!', { size: 80, rot: 10 }),
    panels: [
      deepEnd() + swimHead('mulu', 245, 182, .62, { gog: 'eyes', expr: 'determined' }) +
      caption('1.8m 깊은 쪽') + B(60, 340, '바닥 터치해 볼까!', { tail: 'none', size: 30 }),
      deepSide() + `<g transform="translate(245,300) rotate(180)">${L.person('mulu', { s: .5, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'determined' })}</g>` + bubbles([[300, 160, 10], [320, 130, 7]]) +
      sfx(120, 440, '쑥—', { size: 50, rot: -6, color: '#fff' }),
      deepSide() + `<g transform="translate(245,330) rotate(180)">${L.person('mulu', { s: .5, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'cry' })}</g>` + ear(390, 220, .8) +
      sfx(380, 140, '꾹!', { size: 56, rot: 8, color: '#FFFFFF' }),
      deepEnd() + swimHead('mulu', 245, 182, .62, { gog: 'head', expr: 'worried' }) + sweat(310, 130) +
      B(60, 330, '귀가 아파서 올라왔어…', { tail: 'none', size: 28 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'point', expr: 'flat' }) +
      caption('옆 레인의 아빠') + B(30, 70, '아프면 멈추고\n올라오는 게 맞다.', { tail: 'bl', size: 28 }),
      bg('#F1FBF9') + ear(170, 250, 1.6) + person('mulu', { x: 340, y: 200, s: .6, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'smile' }) +
      caption('코 잡고 살짝 흥, 세게는 금지') + sparkle(100, 140, 12),
      deepEnd() + swimHead('mulu', 245, 182, .62, { gog: 'eyes', expr: 'sparkle' }) + sparkle(120, 110, 14) +
      B(40, 330, '천천히 하니까 괜찮다!', { tail: 'none', size: 29 }),
      tipPanel(ear(150, 190, .9) + swimHead('mulu', 330, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 깊이 내려갈 때 귀', '깊이 내려가다 귀가 꾹 아프면 멈추고 올라와요.\n코를 잡고 살짝 불어 귀를 맞추되 세게는 금지!\n통증이 계속되면 진료를 받아요.'),
    ] },
];
