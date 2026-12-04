// 물루의 수영일기 EP.153~159 (2026-12 둘째 주 게시분, 컷 8장)
const L = require('./w50_lib');
const { P, LINE, sh, path, ell, ln, person, catchDog, PROPS, PW, PH, caption, sfx, sweat, sparkle, bg, pool, home, lockers, street, garage, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, shop, heart, AP, AM, appPhone, hands,
  PINK, appBg, underwater, tilt, bolt, kick, speed, calendar, gogglesC,
  cafe, tree, giftBox, mascCap, ankle, myInfo3, decoCap, yearRec3 } = L;

const momP = (o) => PINK(person('mom', o));
const MINT = (svg) => svg.replace(new RegExp(P.purple, 'g'), AM);
const tag = (x, y, t) => `<text x="${x}" y="${y}" font-family="Gaegu" font-weight="700" font-size="30" fill="${LINE}" text-anchor="middle">${t}</text>`;

module.exports = [
  // ════ EP.153 팔에 힘 빼
  { ep: '153', title: '팔에 힘 빼', teaser: '돌아오는 팔은 툭, 쉬어 가기',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 440, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'determined' }) + bolt(760, 700, 2) + bolt(860, 800, 1.6),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + bolt(130, 150, 1.4) + bolt(370, 150, 1.4) +
      caption('온 힘을 다해 자유형') + sfx(245, 430, '으라차차!', { size: 48, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'cry' }) + sweat(320, 190) +
      B(120, 30, '50m인데\n어깨가 뻐근…', { tail: 'bl', size: 28 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'smile' }) +
      B(20, 30, '물 밖으로 돌아오는\n팔에도 힘 줬지?', { tail: 'bl', size: 26 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'happy' }) +
      caption('팔꿈치부터 쓱—') + B(300, 120, '손은 툭!', { tail: 'bl', size: 28 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'smile' }) + waterFront(262) +
      caption('미는 팔엔 힘, 돌아오는 팔은 휴식') + sfx(245, 430, '쓱— 툭, 쓱— 툭', { size: 42, rot: -4, color: '#5BB8E0' }),
      pool(240) + swimHead('mulu', 260, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 190) +
      B(110, 340, '어, 덜 힘들다!', { tail: 'none', size: 32 }),
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'hips', expr: 'wink' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 30, '그치~?', { tail: 'bl', size: 28 }) + B(230, 110, '100m 더 갈 수 있겠어!', { tail: 'br', size: 24 }),
      tipPanel(swimHead('mulu', 245, 168, .62, { gog: 'eyes', expr: 'happy' }) + waterFront(210, .85, 330) + sparkle(110, 90, 12),
        '물루 TIP · 팔 돌릴 때 힘 빼기', '물 밖으로 돌아오는 팔은 팔꿈치부터 가볍게.\n손과 손목은 힘을 빼고 툭 내려놓아요.\n힘은 물을 뒤로 밀 때만 쓰기!'),
    ] },

  // ════ EP.154 엄마 선물은 수경
  { ep: '154', title: '엄마 선물은 수경', teaser: '아빠의 크리스마스 선물 고민',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('dad', { x: 400, y: 790, s: 1.35, outfit: 'casual', arms: 'hold', expr: 'flat', prop: giftBox(0, 108, .55) }) + tree(800, 820, 1.5),
    panels: [
      shop() + person('dad', { x: 245, y: 240, s: .82, outfit: 'casual', arms: 'face', expr: 'worried' }) +
      caption('크리스마스 선물 고민') + B(40, 80, '…수경이 좋겠군.', { tail: 'bl', size: 28 }),
      shop() + gogglesC(130, 250, 2.2, '#BFEBFF') + gogglesC(360, 250, 2.2, '#B9A9F0', '#FF9EB8') + sweat(420, 130) +
      B(90, 380, '어느 게 맞으려나…', { tail: 'none', size: 30 }),
      shop() + person('mulu', { x: 150, y: 250, s: .74, outfit: 'casual', arms: 'point', expr: 'smile' }) + person('dad', { x: 360, y: 240, s: .78, outfit: 'casual', arms: 'down', expr: 'flat', flip: true }) +
      caption('지나가던 물루') + B(150, 80, '끈 없이 눈에 대고\n살짝 눌러 봐!', { tail: 'bl', size: 25 }),
      shop() + person('dad', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'face', expr: 'flat', gog: 'eyes' }) +
      sfx(380, 140, '쏙… 붙었다', { size: 40, rot: 8 }),
      shop() + person('mulu', { x: 245, y: 250, s: .82, outfit: 'casual', arms: 'spread', expr: 'shock' }) +
      B(60, 50, '근데 그건\n아빠 얼굴이잖아!', { tail: 'bl', size: 27 }),
      home() + tree(400, 330, .9) + momP({ x: 190, y: 240, s: .8, outfit: 'casual', arms: 'hold', expr: 'sparkle', prop: gogglesC(0, 112, 1.2, '#B9A9F0', '#FF9EB8') }) + sparkle(90, 120, 12) +
      caption('크리스마스 아침') + B(220, 40, '어머, 예쁘다!', { tail: 'bl', size: 28 }),
      home() + tree(420, 330, .8) + momP({ x: 150, y: 240, s: .76, outfit: 'casual', arms: 'face', expr: 'worried', gog: 'eyes' }) + person('dad', { x: 330, y: 250, s: .74, outfit: 'casual', arms: 'hold', expr: 'flat' }) +
      B(10, 30, '…좀 헐렁하네?', { tail: 'bl', size: 26 }) + B(230, 120, '영수증 있다.', { tail: 'br', size: 26 }),
      tipPanel(gogglesC(150, 170, 2.2, '#B9A9F0', '#FF9EB8') + giftBox(350, 220, .9),
        '물루 TIP · 수경 맞는지 확인하기', '끈 없이 눈에 대고 살짝 눌렀을 때\n잠깐 붙어 있으면 얼굴에 잘 맞는 거예요.\n선물이라면 교환 가능한지도 꼭 확인!'),
    ] },

  // ════ EP.155 옆으로 누워 발차기
  { ep: '155', title: '옆으로 누워 발차기', teaser: '숨 쉴 때마다 기우뚱',
    cover: { char: swimmer({ expr: 'smile', arms: 'up', gog: 'eyes' }) },
    titleArt: tilt(540, 820, -75, person('mulu', { s: 1.3, outfit: 'swim', cap: true, gog: 'eyes', arms: 'point', expr: 'happy' })) + sfx(800, 680, '파닥파닥', { size: 54, rot: 8, color: '#5BB8E0' }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'worried' }) + waterFront(262) + sweat(320, 170) +
      caption('숨 쉴 때마다') + B(100, 340, '몸이 기우뚱…', { tail: 'none', size: 32 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'smile' }) +
      B(60, 40, '사이드 킥\n해 봤어?', { tail: 'bl', size: 30 }),
      underwater() + tilt(250, 290, -80, person('mulu', { s: .62, outfit: 'swim', cap: true, gog: 'eyes', arms: 'point', expr: 'smile' })) +
      caption('한 팔은 앞으로, 옆으로 눕기'),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('얼굴은 천장 쪽으로') + sfx(245, 430, '파닥파닥', { size: 48, rot: -4, color: '#5BB8E0' }),
      pool(240) + swimHead('mulu', 245, 232, .66, { gog: 'eyes', expr: 'shock' }) + waterFront(250) + sweat(320, 180) +
      B(80, 340, '으앗, 가라앉는다!', { tail: 'none', size: 30 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'spread', expr: 'smile' }) +
      B(30, 30, '발은 작고 빠르게,\n어깨는 물 위로!', { tail: 'bl', size: 26 }),
      pool(240) + swimHead('mulu', 260, 222, .66, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 190) + sparkle(400, 110, 12) +
      B(80, 340, '기우뚱이 줄었어!', { tail: 'none', size: 30 }),
      tipPanel(tilt(250, 180, -80, person('mulu', { s: .42, outfit: 'swim', cap: true, gog: 'eyes', arms: 'point', expr: 'happy' })) + waterFront(230, .6, 330),
        '물루 TIP · 사이드 킥 연습', '한 팔은 앞으로 뻗고 옆으로 누워 발차기!\n얼굴은 천장 쪽으로 두고 편하게 숨 쉬어요.\n양쪽을 번갈아 하며 균형을 잡아요.'),
    ] },

  // ════ EP.156 아바타도 새 수모 (앱: 내정보 → 꾸미기 · 아바타)
  { ep: '156', title: '아바타도 새 수모', teaser: '민트 수모 샀으면, 앱 속 나도!',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'hips', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'casual', arms: 'hold', expr: 'sparkle', prop: mascCap(0, 120, .9, AM) }) + sparkle(800, 700, 30) + sparkle(860, 820, 20),
    panels: [
      shop() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'hold', expr: 'sparkle', prop: mascCap(0, 120, .7, AM) }) +
      caption('새 수모 득템!') + B(150, 70, '민트색이다~!', { tail: 'bl', size: 30 }),
      pool(240) + MINT(swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'sparkle' })) + waterFront(262) + sparkle(110, 120, 12) + sparkle(390, 110, 12) +
      B(90, 340, '기분까지 새것!', { tail: 'none', size: 32 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'wink' }) +
      B(20, 30, '근데 앱 속 물루는\n아직 그대로던데?', { tail: 'bl', size: 26 }),
      appBg() + appPhone(145, 92, 1.0, myInfo3(1), { tab: '내정보' }) + hands(245, 440, 1) +
      caption('내정보 → 「꾸미기」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, decoCap(AM), { tab: '내정보' }) + hands(245, 440, 1) + sparkle(100, 150, 14) + sparkle(400, 120, 12) +
      sfx(410, 340, '똑같다!', { size: 44, rot: 10, color: '#0E9F93' }),
      home() + person('mulu', { x: 220, y: 240, s: .84, outfit: 'casual', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) + catchDog({ x: 400, y: 340, s: .55, pose: 'sit', expr: 'happy' }) +
      B(40, 40, '앱 속 나도\n민트 수모!', { tail: 'bl', size: 28 }) + B(340, 190, '멍!', { tail: 'bc', size: 28 }),
      pool(240) + MINT(swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'happy' })) + swimHead('yoonseul', 150, 222, .58, { gog: 'eyes', expr: 'wink' }) + waterFront(262) +
      B(90, 340, '오늘도 신나게!', { tail: 'none', size: 32 }),
      tipPanel(mascCap(150, 220, 1.3, AM) + MINT(swimHead('mulu', 340, 190, .5, { gog: 'eyes', expr: 'happy' })) + waterFront(230, .85, 330),
        '물루 TIP · 아바타 꾸미기', '물루 앱 내정보 → 「꾸미기」\n새 수모, 오늘의 기분에 맞춰\n내 아바타를 바꿔 봐요.'),
    ] },

  // ════ EP.157 내년 목표는 작게
  { ep: '157', title: '내년 목표는 작게', teaser: '“매일 3km”라고 적으려다',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'head' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'hoodie', arms: 'fist', expr: 'determined' }) + calendar(800, 760, 1.5, [1, 4, 8, 11]),
    panels: [
      home() + tree(410, 330, .8) + person('mulu', { x: 200, y: 240, s: .84, outfit: 'hoodie', arms: 'fist', expr: 'determined' }) +
      caption('연말, 새해 목표 쓰기') + B(40, 70, '내년엔 매일 3km!', { tail: 'bl', size: 28 }),
      home() + momP({ x: 245, y: 240, s: .82, outfit: 'apron', arms: 'hips', expr: 'worried' }) +
      B(60, 50, '작년에도\n그렇게 썼지?', { tail: 'bl', size: 29 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'cry' }) + sweat(320, 200) +
      B(70, 40, '…2주 만에 포기했었지', { tail: 'bl', size: 27 }),
      garage() + person('dad', { x: 245, y: 240, s: .82, outfit: 'coverall', arms: 'hips', expr: 'flat' }) +
      B(40, 120, '주 2번.\n그거면 된다.', { tail: 'bl', size: 30 }),
      bg('#F3EEFF') + calendar(245, 270, 1.8, [1, 3, 6, 8, 11, 13]) + sparkle(80, 130, 12) + sparkle(410, 120, 12) +
      caption('일주일에 두 번만'),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('연습 삼아 이번 주부터') + B(100, 340, '두 번, 성공!', { tail: 'none', size: 32 }),
      home() + person('mulu', { x: 220, y: 240, s: .84, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + catchDog({ x: 400, y: 340, s: .55, pose: 'sit', expr: 'happy' }) + sparkle(90, 130, 12) +
      B(40, 30, '지킬 수 있으니까\n더 신난다!', { tail: 'bl', size: 27 }) + B(340, 190, '멍!', { tail: 'bc', size: 28 }),
      tipPanel(calendar(150, 160, .85, [1, 4, 8, 11]) + swimHead('mulu', 340, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 새해 수영 목표', '거리보다 횟수부터, 지킬 수 있게 작게!\n“일주일에 두 번”처럼 정해 두고\n익숙해지면 조금씩 늘려요.'),
    ] },

  // ════ EP.158 윤슬이랑 한 해 결산 (앱: 내정보 → 내 한 해 기록)
  { ep: '158', title: '윤슬이랑 한 해 결산', teaser: '올해 누가 더 많이 갔을까?',
    cover: { char: swimmer({ expr: 'happy', arms: 'up', gog: 'eyes' }) },
    titleArt: person('yoonseul', { x: 360, y: 790, s: 1.25, outfit: 'trend', arms: 'spread', expr: 'wink' }) + person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'casual', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, 1.1)) }),
    panels: [
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'up', expr: 'sparkle' }) +
      caption('연말 카페 약속') + B(220, 70, '올해 결산하자!', { tail: 'br', size: 27 }),
      cafe() + person('yoonseul', { x: 245, y: 250, s: .82, outfit: 'trend', arms: 'phone', expr: 'wink', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(260, 40, '난 수영장\n사진 1,000장!', { tail: 'bl', size: 26 }),
      appBg() + appPhone(145, 92, 1.0, myInfo3(0), { tab: '내정보' }) + hands(245, 440, 1) +
      caption('내정보 → 「내 한 해 기록」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, yearRec3(), { tab: '내정보' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      sfx(410, 340, '142일!', { size: 46, rot: 10, color: '#0E9F93' }),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'spread', expr: 'shock' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'hips', expr: 'proud' }) +
      B(10, 40, '나보다 많이\n갔잖아?!', { tail: 'bl', size: 27 }) + B(290, 130, '헤헤~', { tail: 'br', size: 28 }),
      cafe() + person('yoonseul', { x: 245, y: 250, s: .82, outfit: 'trend', arms: 'fist', expr: 'determined' }) +
      B(80, 40, '내년엔 내가 이긴다!', { tail: 'bl', size: 28 }),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'up', expr: 'happy' }) + heart(245, 150, 1.6) +
      B(80, 30, '그럼 내년에도 같이 가자!', { tail: 'none', size: 25 }),
      tipPanel(swimHead('yoonseul', 170, 180, .5, { gog: 'eyes', expr: 'wink' }) + swimHead('mulu', 330, 180, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(220, .85, 330),
        '물루 TIP · 올해 수영 결산', '물루 앱 내정보 → 「내 한 해 기록」\n수영한 날·거리·가장 많이 간 곳을 한눈에!\n친구와 같이 보면 내년 목표도 생겨요.'),
    ] },

  // ════ EP.159 발목이 뻣뻣해
  { ep: '159', title: '발목이 뻣뻣해', teaser: '발차기가 제자리인 이유',
    cover: { char: swimmer({ expr: 'worried', arms: 'down', gog: 'eyes' }) },
    titleArt: ankle(380, 860, 2.4, false) + ankle(720, 860, 2.4, true) + sfx(560, 1050, '딱딱 vs 쭉', { size: 54, rot: -4 }),
    panels: [
      pool(240) + kick(170, 250, .7) + swimHead('mulu', 260, 222, .62, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('킥판 발차기') + sfx(245, 430, '파닥파닥!', { size: 50, rot: -4, color: '#5BB8E0' }),
      pool(240) + kick(170, 250, .7) + swimHead('mulu', 260, 222, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(100, 340, '제자리야…', { tail: 'none', size: 34 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'point', expr: 'flat' }) +
      caption('옆 레인의 아빠') + B(40, 70, '발목이 딱딱하다.', { tail: 'bl', size: 30 }),
      bg('#FFF4EC') + ankle(150, 330, 1.7, false) + ankle(330, 330, 1.7, true) + tag(150, 470, '물루 발') + tag(360, 470, '아빠 발') +
      sfx(245, 110, '쭉 펴진다?!', { size: 48, rot: -4 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'worried' }) +
      B(60, 40, '어떻게 하면\n부드러워져?', { tail: 'bl', size: 29 }),
      bg('#F1FBF9') + ankle(220, 330, 2, true) + sparkle(380, 160, 14) +
      caption('앉아서 발등 쭉, 10초씩') + B(30, 430, '천천히~', { tail: 'none', size: 28 }),
      pool(240) + kick(170, 250, .7) + swimHead('mulu', 260, 222, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(130, 190) +
      B(80, 340, '조금씩 나간다!', { tail: 'none', size: 32 }),
      tipPanel(ankle(150, 190, .9, true) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 발목 부드럽게', '발목이 굳으면 발차기가 물을 잘 못 밀어요.\n앉아서 발등을 쭉 펴고 10초씩 천천히!\n아프거나 무릎이 불편하면 바로 멈춰요.'),
    ] },
];
