// 물루의 수영일기 EP.216~222 (2027-01 첫째 주 게시분, 컷 8장)
const L = require('./w53_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed, restaurant, hotel,
  ln, tag, heart, shallow, snowflakes, office, calendar, entryMap,
  ricecake, steamUp, walkSign, swimfoodNY, loungeNY } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.216 물에서 일어서기
  { ep: '216', title: '일어서는 법부터', teaser: '엄마의 1년 전 첫날',
    cover: { char: swimmer({ expr: 'smile', arms: 'down', gog: 'eyes' }) },
    titleArt: momP({ x: 540, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'down', expr: 'smile' }) + sfx(820, 700, '쑥!', { size: 80, rot: 10 }),
    panels: [
      home() + momP({ x: 150, y: 240, s: .76, outfit: 'apron', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) + person('mulu', { x: 360, y: 240, s: .74, outfit: 'hoodie', arms: 'down', expr: 'normal' }) +
      B(10, 40, '1년 전 첫날\n생각나니?', { tail: 'bl', size: 28 }),
      shallow() + momHead(245, 250, .62, { gog: 'eyes', expr: 'shock' }) + L.waterFront(270, .8) + sweat(320, 190) +
      caption('1년 전, 엄마') + sfx(245, 120, '못 일어나겠어!', { size: 44, rot: -4 }),
      shallow() + person('mulu', { x: 245, y: 150, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'point', expr: 'normal' }) + L.waterFront(260, .8) +
      B(20, 330, '무릎부터 가슴으로!', { tail: 'none', size: 29 }),
      underwater() + PINK(`<g transform="translate(245,280)">${person('mom', { s: .56, outfit: 'swim', cap: true, gog: 'eyes', arms: 'forward', expr: 'determined' })}</g>`) + bubbles([[300, 150, 9], [320, 120, 6]]) +
      caption('손으로 물을 꾹 누르고'),
      shallow() + momP({ x: 245, y: 150, s: .72, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'sparkle' }) + L.waterFront(260, .8) +
      caption('고개 들고 발 딛기') + sfx(400, 120, '쑥!', { size: 56, rot: 8 }),
      shallow() + momP({ x: 245, y: 150, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'hips', expr: 'proud' }) + L.waterFront(260, .8) +
      B(20, 330, '이제 물이 안 무서워!', { tail: 'none', size: 28 }),
      home() + momP({ x: 150, y: 240, s: .76, outfit: 'apron', arms: 'hips', expr: 'proud' }) + person('mulu', { x: 360, y: 240, s: .74, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      B(10, 40, '그 엄마가\n지금은 1km!', { tail: 'bl', size: 28 }),
      tipPanel(momHead(245, 196, .56, { gog: 'eyes', expr: 'smile' }) + waterFront(230, .85, 330),
        '물루 TIP · 물에서 일어서기', '엎드려 떠 있다 일어설 땐 무릎을 가슴으로!\n두 손으로 물을 아래로 누르며 고개를 들고\n발을 바닥에 딛어요. 처음엔 얕은 곳에서.'),
    ] },

  // ════ EP.217 아빠는 걷기 레인
  { ep: '217', title: '아빠는 걷기 레인', teaser: '오늘은 헤엄 말고 걸어요',
    cover: { char: swimmer({ expr: 'normal', arms: 'down', gog: 'eyes' }) },
    titleArt: walkSign(540, 760, 2) + person('dad', { x: 540, y: 920, s: 1.0, outfit: 'trunks', arms: 'down', expr: 'flat' }),
    panels: [
      home() + person('dad', { x: 245, y: 240, s: .84, outfit: 'casual', arms: 'hold', expr: 'flat' }) + sweat(330, 160) +
      caption('정비소 일로 무릎이 뻐근') + B(40, 80, '오늘은 쉴까…', { tail: 'bl', size: 30 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'point', expr: 'happy' }) +
      B(20, 40, '걷기 레인 가 보자!\n우리 수영장에 있어', { tail: 'bl', size: 26 }),
      poolDeck(400) + walkSign(360, 300, 1) + person('dad', { x: 160, y: 230, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) +
      caption('걷기 레인'),
      shallow() + person('dad', { x: 245, y: 150, s: .72, outfit: 'trunks', arms: 'forward', expr: 'flat' }) + L.waterFront(260, .8) +
      sfx(245, 470, '저벅… 저벅…', { size: 46, rot: -4, color: '#3F8FB8' }),
      shallow() + person('dad', { x: 245, y: 150, s: .72, outfit: 'trunks', arms: 'down', expr: 'smile' }) + L.waterFront(260, .8) +
      B(20, 330, '…물이 받쳐 주는군.', { tail: 'none', size: 28 }),
      shallow() + person('dad', { x: 150, y: 150, s: .66, outfit: 'trunks', arms: 'down', expr: 'flat' }) + person('mulu', { x: 340, y: 160, s: .64, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + L.waterFront(260, .8) +
      caption('20분 같이 걷기'),
      home() + person('dad', { x: 150, y: 240, s: .78, outfit: 'casual', arms: 'down', expr: 'proud' }) + momP({ x: 360, y: 240, s: .76, outfit: 'apron', arms: 'hips', expr: 'happy' }) +
      B(10, 40, '…내일도 간다.', { tail: 'bl', size: 28 }) + B(280, 140, '웬일이래~', { tail: 'br', size: 26 }),
      tipPanel(swimHead('dad', 245, 196, .56, { gog: 'head', expr: 'smile' }) + waterFront(230, .85, 330),
        '물루 TIP · 물속 걷기', '걷기 레인이 있으면 물속 걷기도 좋은 운동!\n물이 몸을 받쳐 줘 관절 부담이 적어요.\n통증이 계속되면 쉬고 진료 받아요.'),
    ] },

  // ════ EP.218 접영 손은 어깨 너비
  { ep: '218', title: '접영 손은 어깨 너비', teaser: '손이 머리 앞에서 쾅',
    cover: { char: swimmer({ expr: 'determined', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 540, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'determined' }) + sfx(820, 700, '쫙!', { size: 80, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('중급반 접영 시간') + sfx(245, 430, '첨— 벙!', { size: 56, rot: -6, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 245, 232, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(60, 340, '자꾸 머리가 처박혀…', { tail: 'none', size: 28 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'normal' }) +
      B(20, 40, '손이 머리 앞에서\n모이고 있어!', { tail: 'bl', size: 27 }),
      entryMap(true) + tag(245, 470, '❌') + caption('머리 앞에서 쾅'),
      entryMap(false) + tag(245, 470, '⭕') + caption('어깨 너비로 쏙'),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 200) +
      sfx(245, 430, '쭉— 웨이브~', { size: 50, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('mulu', { x: 150, y: 230, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + person('yoonseul', { x: 360, y: 220, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }) +
      B(10, 40, '덜 가라앉아!', { tail: 'bl', size: 28 }) + B(300, 150, '굿~', { tail: 'br', size: 30 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'sparkle' }) + waterFront(230, .85, 330),
        '물루 TIP · 접영 손 입수', '접영 손은 어깨 너비 앞으로 넣어요.\n머리 앞에서 모으면 몸이 아래로 꽂혀요.\n손끝부터 쏙, 넣은 뒤 앞으로 쭉!'),
    ] },

  // ════ EP.219 수영 끝 떡국 (앱: 스윔푸드 등록하기)
  { ep: '219', title: '수영 끝나고 떡국', teaser: '새해엔 역시',
    cover: { char: swimmer({ expr: 'happy', arms: 'up', gog: 'eyes' }) },
    titleArt: ricecake(540, 880, 2.4) + steamUp(540, 780) + sfx(820, 720, '후루룩', { size: 60, rot: 10 }),
    panels: [
      street('#DDE6F5') + snowflakes() + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'down', expr: 'sleepy' }) + momP({ x: 360, y: 240, s: .74, outfit: 'casual', arms: 'down', expr: 'happy' }) +
      caption('새벽 수영 끝') + B(20, 80, '배고파…', { tail: 'bl', size: 30 }),
      street('#DDE6F5') + momP({ x: 245, y: 240, s: .82, outfit: 'casual', arms: 'point', expr: 'sparkle' }) +
      B(20, 40, '저기 새로 생긴\n떡국집 가 볼래?', { tail: 'bl', size: 27 }),
      restaurant() + ricecake(245, 360, 1.3) + steamUp(245, 300) + caption('뜨끈한 떡국 한 그릇'),
      restaurant() + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + momP({ x: 360, y: 240, s: .74, outfit: 'casual', arms: 'hold', expr: 'happy' }) +
      B(10, 40, '몸이 사르르~', { tail: 'bl', size: 28 }) + B(290, 140, '한 살 더!', { tail: 'br', size: 27 }),
      appBg() + appPhone(145, 92, 1.0, swimfoodNY(false), { plus: false }) + hands(245, 440, 1) +
      caption('수영장 상세 → 🍜 스윔푸드'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, swimfoodNY(true), { plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「스윔푸드 등록하기」'),
      home() + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) + person('dad', { x: 360, y: 240, s: .76, outfit: 'casual', arms: 'down', expr: 'flat' }) +
      B(10, 40, '다음엔 아빠도!', { tail: 'bl', size: 28 }) + B(290, 140, '…곱빼기.', { tail: 'br', size: 27 }),
      tipPanel(ricecake(245, 220, .9) + steamUp(245, 180),
        '물루 TIP · 수영장 근처 맛집 남기기', '물루 앱 수영장 상세 → 커뮤니티 → 「🍜 스윔푸드」\n「스윔푸드 등록하기」로 맛집을 남기면\n같은 수영장 사람들이 함께 봐요.'),
    ] },

  // ════ EP.220 호텔 수영장
  { ep: '220', title: '윤슬의 호텔 수영장', teaser: '여행 가서도 수영',
    cover: { char: swimmer({ expr: 'wink', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('yoonseul', { x: 540, y: 790, s: 1.3, outfit: 'trend', arms: 'wave', expr: 'wink' }) + G(L.suitcase(820, 900, 1.4)),
    panels: [
      hotel() + person('yoonseul', { x: 200, y: 240, s: .82, outfit: 'trend', arms: 'up', expr: 'sparkle' }) +
      caption('윤슬, 겨울 여행') + B(40, 80, '호텔에 수영장이!', { tail: 'bl', size: 28 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', arms: 'hips', expr: 'happy' }) +
      B(20, 40, '바로 들어가야지~', { tail: 'bl', size: 28 }),
      poolDeck(400) + person('yoonseul', { x: 160, y: 220, s: .76, outfit: 'swimT', arms: 'face', expr: 'shock' }) + walkSignLocal() +
      caption('입구 안내판') + sfx(380, 470, '수모 필수!', { size: 40, rot: -4 }),
      hotel() + person('yoonseul', { x: 245, y: 240, s: .82, outfit: 'trend', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, .9)) }) + sweat(330, 160) +
      B(20, 40, '수모 안 가져왔는데…', { tail: 'bl', size: 28 }),
      hotel() + person('yoonseul', { x: 150, y: 240, s: .76, outfit: 'trend', arms: 'down', expr: 'smile' }) + G(PROPS.cap(360, 300, 1.2)) +
      caption('프런트에 물어보니') + B(240, 90, '빌려준대!', { tail: 'bl', size: 28 }),
      pool(240) + swimHead('yoonseul', 245, 222, .62, { gog: 'eyes', expr: 'wink' }) + waterFront(262) +
      caption('이용 시간도 확인 완료') + B(40, 340, '여행 수영 최고~', { tail: 'none', size: 29 }),
      office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) +
      caption('그 시각, 물루') + B(40, 80, '부럽다… 나도 갈래!', { tail: 'bl', size: 28 }),
      tipPanel(swimHead('yoonseul', 245, 196, .56, { gog: 'eyes', expr: 'wink' }) + waterFront(230, .85, 330),
        '물루 TIP · 호텔 수영장 갈 때', '호텔 수영장은 규칙이 저마다 달라요.\n수모 필수인지, 이용 시간은 언제인지\n프런트나 안내판에서 먼저 확인해요.'),
    ] },

  // ════ EP.221 새해 첫 함께 수영 (앱: 크루 라운지 📅 일정)
  { ep: '221', title: '크루 새해 첫 수영', teaser: '일정에 나도 갈게요',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 300, y: 790, s: 1.15, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + momP({ x: 560, y: 790, s: 1.15, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + person('yoonseul', { x: 820, y: 790, s: 1.1, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }),
    panels: [
      office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'phone', expr: 'normal', prop: G(PROPS.phone(68, 30, .9)) }) +
      caption('크루 탭에 새 소식') + B(40, 80, '새벽물결 라운지다!', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, loungeNY(false), { tab: '크루' }) + hands(245, 440, 1) +
      caption('크루 → 라운지 📅 일정'),
      office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) + sparkle(110, 150, 14) +
      B(40, 70, '새해 첫 수영!\n토요일 7시!', { tail: 'bl', size: 29 }),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, loungeNY(true), { tab: '크루' }) + hands(245, 440, 1) +
      caption('나도 갈게요 ✓'),
      pool(240) + swimHead('mulu', 120, 222, .52, { gog: 'eyes', expr: 'happy' }) + momHead(220, 222, .52, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 320, 222, .5, { gog: 'eyes', expr: 'wink' }) + swimHead('dad', 420, 222, .5, { gog: 'eyes', expr: 'flat' }) + waterFront(262) +
      caption('토요일 아침 7시') + B(60, 340, '다 같이 한 레인!', { tail: 'none', size: 30 }),
      poolDeck(400) + person('mulu', { x: 120, y: 230, s: .66, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + momP({ x: 245, y: 230, s: .66, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) + person('yoonseul', { x: 370, y: 230, s: .64, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }) +
      B(40, 40, '올해도 잘 부탁해!', { tail: 'bl', size: 28 }),
      street('#DDEBFF') + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'fist', expr: 'determined' }) +
      B(40, 70, '다음 일정은\n내가 올려야지!', { tail: 'bl', size: 28 }),
      tipPanel(swimHead('mulu', 170, 190, .5, { gog: 'eyes', expr: 'happy' }) + momHead(330, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 크루 일정 확인하기', '물루 앱 크루 탭 → 「크루」 → 라운지\n📅 일정에서 다 같이 수영할 날을 보고\n📌 공지로 크루 소식도 확인해요.'),
    ] },

  // ════ EP.222 어제의 나와 비교
  { ep: '222', title: '옆 레인 말고 나', teaser: '왜 다들 나보다 빠르지',
    cover: { char: swimmer({ expr: 'smile', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 540, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'smile' }) + sfx(820, 700, '어제보다!', { size: 56, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 150, 226, .56, { gog: 'eyes', expr: 'worried' }) + swimHead('yoonseul', 330, 222, .54, { gog: 'eyes', expr: 'happy' }) + waterFront(262) + speed(400, 200) +
      caption('중급반 2주째') + sfx(330, 430, '휘리릭~', { size: 48, rot: -6, color: '#3F8FB8' }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'sad' }) + sweat(330, 160) +
      B(40, 70, '나만 제일 느려…', { tail: 'bl', size: 29 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'hips', expr: 'flat' }) +
      B(20, 40, '옆 사람 말고\n지난주 너랑 봐라.', { tail: 'bl', size: 28 }),
      bg('#FFF6EC') + calendar(245, 280, 1.8, [0, 2, 5, 7, 9, 12]) + caption('지난주 나') + sfx(245, 470, '50m에 헉헉', { size: 40, rot: -4 }),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + speed(160, 200) +
      caption('이번 주 나') + sfx(245, 430, '100m 쉬지 않고!', { size: 44, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + sparkle(100, 120, 14) +
      B(40, 70, '나 늘었잖아?!', { tail: 'bl', size: 30 }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'proud' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '…그거면 됐다.', { tail: 'bl', size: 27 }) + B(290, 140, '헤헤!', { tail: 'br', size: 28 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'smile' }) + waterFront(230, .85, 330),
        '물루 TIP · 비교는 지난주 나와', '옆 레인 사람과 비교하면 지치기 쉬워요.\n지난주의 나와 거리·쉬는 횟수를 견줘 봐요.\n조금씩 늘어난 게 보여요.'),
    ] },
];

// 호텔 수영장 안내판 (로컬)
function walkSignLocal() {
  return G(`<g transform="translate(380,300)">${L.sh('rect', { x: -90, y: -70, width: 180, height: 140, rx: 10 }, '#FFFFFF', { lw: 3 })}</g>`) +
    ['수영장 이용 안내', '· 수모 필수', '· 이용 시간 확인'].map((t, i) => `<text x="${i ? 310 : 380}" y="${272 + i * 32}" font-family="Gaegu" font-weight="700" font-size="${i ? 24 : 22}" fill="${L.LINE}" text-anchor="${i ? 'start' : 'middle'}">${t}</text>`).join('');
}
