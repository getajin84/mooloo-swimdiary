// 물루의 수영일기 EP.209~215 (2027-01 첫째 주 게시분, 컷 8장)
const L = require('./w53_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed,
  ln, tag, heart, shallow, ladderPool, showerRoom, office, snowflakes,
  glasses, glassCase, bench, ladderSide, suitsLine, writeNew, feedOwn, watchMulu, checkin2, certPhoto, stampTown } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.209 바닥 차고 퐁퐁
  { ep: '209', title: '바닥 차고 퐁퐁', teaser: '숨 리듬이 자꾸 엉킬 때',
    cover: { char: swimmer({ expr: 'happy', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 540, y: 760, s: 1.3, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'happy' }) + sfx(820, 700, '퐁!', { size: 90, rot: 10 }) + sfx(300, 1000, '음—', { size: 60, rot: -8, color: '#3F8FB8' }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .64, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      caption('25m만 가도 헉헉') + sfx(245, 430, '헉… 헉…', { size: 52, rot: -6, color: '#3F8FB8' }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'hips', expr: 'flat' }) +
      B(30, 60, '숨을 참고 있잖아.\n얕은 데로 와.', { tail: 'bl', size: 27 }),
      shallow() + person('mulu', { x: 245, y: 150, s: .7, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'determined' }) + L.waterFront(260, .8) +
      caption('바닥 차고 올라와서') + sfx(400, 120, '파!', { size: 56, rot: 8 }),
      underwater() + person('mulu', { x: 245, y: 230, s: .66, outfit: 'swim', cap: true, gog: 'eyes', arms: 'down', expr: 'flat' }) + bubbles([[260, 120, 12], [240, 90, 9], [270, 60, 7]]) +
      caption('내려가며 음—'),
      shallow() + person('mulu', { x: 160, y: 150, s: .62, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'happy' }) + person('mulu', { x: 340, y: 230, s: .62, outfit: 'swim', cap: true, gog: 'eyes', arms: 'down', expr: 'flat' }) + L.waterFront(260, .8) +
      sfx(245, 470, '퐁— 퐁— 퐁—', { size: 46, rot: -4, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 200) +
      caption('다시 자유형') + B(60, 340, '숨이 덜 차!', { tail: 'none', size: 30 }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '내쉬는 게 먼저다.', { tail: 'bl', size: 27 }) + B(290, 140, '퐁퐁!', { tail: 'br', size: 28 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 퐁퐁 숨 연습', '발이 닿는 곳에서 바닥을 차고 올라와 “파!”\n내려가며 코로 “음—” 길게 내쉬어요.\n10번쯤 이어 하면 숨 리듬이 몸에 붙어요.'),
    ] },

  // ════ EP.210 새해 첫 강습 (앱: ＋ → 오늘의 수영 기록)
  { ep: '210', title: '중급반 첫날', teaser: '이건 남겨 둬야 해',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.3, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + sfx(800, 700, '중급반!', { size: 70, rot: 10 }),
    panels: [
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .8, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'determined' }) +
      caption('새해 첫 강습 날') + B(40, 70, '드디어 중급반!', { tail: 'bl', size: 30 }),
      pool(240) + swimHead('mulu', 160, 222, .56, { gog: 'eyes', expr: 'determined' }) + swimHead('yoonseul', 330, 222, .54, { gog: 'eyes', expr: 'wink' }) + waterFront(262) +
      sfx(245, 430, '50분 꽉 채움!', { size: 48, rot: -6, color: '#3F8FB8' }),
      lockers() + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) + person('yoonseul', { x: 360, y: 240, s: .74, outfit: 'trend', arms: 'wave', expr: 'wink' }) +
      B(10, 40, '오늘은 남겨야지!', { tail: 'bl', size: 27 }) + B(290, 150, '사진 찍어 줄게', { tail: 'br', size: 24 }),
      appBg() + appPhone(145, 92, 1.0, writeNew(0), { plus: false }) + hands(245, 440, 1) +
      caption('＋ → 「오늘의 수영 기록」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, writeNew(1), { plus: false }) + hands(245, 440, 1) +
      caption('「수영 기록 함께 남기기」'),
      appBg() + appPhone(145, 92, 1.0, writeNew(2), { plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「게시하기」') + sfx(410, 330, '톡!', { size: 42, rot: 10, color: '#E07A5F' }),
      home() + momP({ x: 150, y: 240, s: .76, outfit: 'apron', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) + person('mulu', { x: 360, y: 240, s: .74, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      B(10, 40, '중급반 축하해~\n응원 눌렀다!', { tail: 'bl', size: 26 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'sparkle' }) + waterFront(230, .85, 330),
        '물루 TIP · 특별한 날 기록하기', '물루 앱 ＋ → 「오늘의 수영 기록」\n사진·메모에 「수영 기록 함께 남기기」 체크!\n「게시하기」로 그날을 남겨요.'),
    ] },

  // ════ EP.211 안 보이는 수영 (앱: 내정보 → 지금 가져오기)
  { ep: '211', title: '워치 속 1,200m', teaser: '분명히 헤엄쳤는데?',
    cover: { char: swimmer({ expr: 'shock', arms: 'spread', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.3, outfit: 'hoodie', arms: 'phone', expr: 'shock', prop: G(PROPS.phone(68, 30, 1.1)) }) + G(L.watch(780, 760, 1.6)) + sfx(800, 980, '어디 갔지?', { size: 50, rot: 8 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('워치 차고 새벽 수영') + sfx(245, 430, '1,200m!', { size: 56, rot: -6, color: '#3F8FB8' }),
      office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'phone', expr: 'shock', prop: G(PROPS.phone(68, 30, .9)) }) + sweat(330, 160) +
      caption('점심시간') + B(40, 80, '오늘 수영이 없어?!', { tail: 'bl', size: 29 }),
      appBg() + appPhone(145, 92, 1.0, watchMulu(false), { tab: '내정보' }) + hands(245, 440, 1) +
      caption('내정보 배너'),
      office() + person('yoonseul', { x: 245, y: 240, s: .84, outfit: 'trend', arms: 'point', expr: 'wink' }) +
      B(20, 40, '앱을 열 때 가져와!\n「지금 가져오기」 눌러 봐', { tail: 'bl', size: 24 }),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, watchMulu(true), { tab: '내정보' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「지금 가져오기」'),
      office() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'office', arms: 'up', expr: 'sparkle' }) + sparkle(100, 140, 14) +
      B(40, 70, '1,200m 돌아왔다!', { tail: 'bl', size: 29 }),
      office() + person('mulu', { x: 150, y: 240, s: .76, outfit: 'office', arms: 'phone', expr: 'smile', prop: G(PROPS.phone(68, 30, .9)) }) + person('yoonseul', { x: 360, y: 240, s: .74, outfit: 'trend', arms: 'wave', expr: 'happy' }) +
      B(10, 40, '수영하고 나면\n앱 한 번 열기!', { tail: 'bl', size: 26 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'smile' }) + waterFront(230, .85, 330),
        '물루 TIP · 워치 수영 가져오기', '물루 앱 내정보 → 「지금 가져오기」\n워치 수영은 앱을 열 때 가져와요.\n수영 후 앱을 한 번 열어 확인해요.'),
    ] },

  // ════ EP.212 안경은 케이스에
  { ep: '212', title: '엄마 안경 어디 갔어', teaser: '분명 벤치에 뒀는데',
    cover: { char: swimmer({ expr: 'worried', arms: 'spread', gog: 'eyes' }) },
    titleArt: glasses(540, 860, 3) + sfx(820, 700, '어디지?', { size: 60, rot: 10 }),
    panels: [
      lockers() + bench(445) + glasses(320, 432, 1.2) + momP({ x: 150, y: 220, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'down', expr: 'happy' }) +
      caption('탈의실 벤치') + B(240, 90, '잠깐 여기 둬야지~', { tail: 'bl', size: 25 }),
      showerRoom() + momP({ x: 245, y: 240, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'happy' }) +
      caption('씻고 나왔더니'),
      lockers() + bench(445) + momP({ x: 245, y: 220, s: .82, outfit: 'swim', arms: 'search', expr: 'shock' }) + sweat(320, 150) +
      B(20, 40, '안경… 안경…\n하나도 안 보여!', { tail: 'bl', size: 26 }),
      lockers() + bench(445) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'casual', arms: 'search', expr: 'worried' }) + glasses(420, 470, .8, 20) +
      caption('벤치 밑에서 발견') + sfx(400, 430, '휴!', { size: 44, rot: 8 }),
      lockers() + bench(445) + glasses(245, 432, 1.5) + caption('밟히거나') + sfx(245, 260, '바뀌기 쉬워요', { size: 40, rot: -4 }),
      lockers() + glassCase(245, 300, 1.6, true) + glasses(245, 270, .8) + caption('케이스에 쏙') + sparkle(380, 200, 14),
      lockers() + momP({ x: 150, y: 240, s: .76, outfit: 'casual', arms: 'hold', expr: 'happy', prop: glassCase(0, 120, .7) }) + person('mulu', { x: 360, y: 240, s: .74, outfit: 'casual', arms: 'up', expr: 'happy' }) +
      B(10, 40, '케이스째\n사물함에!', { tail: 'bl', size: 28 }) + B(290, 150, '굿!', { tail: 'br', size: 30 }),
      tipPanel(glassCase(245, 220, 1.1, true) + glasses(245, 196, .6),
        '물루 TIP · 안경 보관하기', '안경은 케이스에 넣어 사물함에 보관해요.\n벤치·바닥에 두면 밟히거나 바뀌기 쉬워요.\n눈이 나쁘면 도수 수경도 좋아요.'),
    ] },

  // ════ EP.213 사다리는 마주 보고
  { ep: '213', title: '사다리는 마주 보고', teaser: '등 돌리고 내려가다가',
    cover: { char: swimmer({ expr: 'shock', arms: 'up', gog: 'eyes' }) },
    titleArt: ladderSide(500, 760, 1180) + person('mulu', { x: 700, y: 820, s: 1.1, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'smile' }),
    panels: [
      ladderPool(260) + person('yoonseul', { x: 180, y: 190, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'down', expr: 'happy' }) +
      caption('윤슬, 새 수영장 첫날') + B(240, 70, '사다리로 쏙~', { tail: 'bl', size: 28 }),
      ladderPool(260) + person('yoonseul', { x: 200, y: 230, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'spread', expr: 'shock' }) + sweat(270, 170) +
      sfx(360, 140, '미끌!', { size: 56, rot: 8 }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'point', expr: 'worried' }) +
      B(20, 40, '사다리는 등지면\n발이 안 보여!', { tail: 'bl', size: 27 }),
      bg('#E8F6FB') + ladderSide(170, 200, 470) + person('mulu', { x: 330, y: 260, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'smile' }) +
      caption('사다리 쪽을 보고'),
      ladderPool(260) + person('yoonseul', { x: 180, y: 210, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'hold', expr: 'determined' }) +
      caption('손잡이 꼭, 한 칸씩'),
      ladderPool(260) + swimHead('yoonseul', 200, 262, .6, { gog: 'head', expr: 'happy' }) + L.waterFront(300) + sparkle(320, 160, 14) +
      B(240, 70, '안전하게 입수!', { tail: 'bl', size: 28 }),
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 40, '사진은 나중에~', { tail: 'bl', size: 27 }),
      tipPanel(ladderSide(200, 190, 300) + person('mulu', { x: 330, y: 200, s: .42, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'smile' }),
        '물루 TIP · 사다리로 들어가기', '사다리는 사다리 쪽을 보고 내려가요.\n두 손으로 손잡이를 잡고 한 칸씩!\n등지고 내려가면 발을 헛디디기 쉬워요.'),
    ] },

  // ════ EP.214 수영복은 두 벌
  { ep: '214', title: '수영복은 두 벌', teaser: '아침에 입으려니 축축',
    cover: { char: swimmer({ expr: 'sad', arms: 'down', gog: 'eyes' }) },
    titleArt: suitsLine(760) + sfx(540, 1060, '번갈아~', { size: 60, rot: -6 }),
    panels: [
      home('#EAF2FF') + snowflakes() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'hold', expr: 'sad', prop: G(`<g transform="translate(0,120)"><path d="M-34,0 H34 L26,40 Q40,70 22,96 H-22 Q-40,70 -26,40Z" fill="#B9A6F5" stroke="${LINE}" stroke-width="3"/></g>`) }) +
      caption('새벽 5시 50분') + B(40, 80, '어제 수영복이 축축…', { tail: 'bl', size: 28 }),
      home('#EAF2FF') + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'cry' }) + sweat(330, 160) +
      B(40, 70, '차갑게 입고\n가야 하나…', { tail: 'bl', size: 28 }),
      street('#DDE6F5') + person('yoonseul', { x: 245, y: 240, s: .82, outfit: 'trend', arms: 'point', expr: 'wink' }) +
      caption('출근길, 윤슬') + B(20, 80, '난 두 벌 번갈아 입어!', { tail: 'bl', size: 28 }),
      home() + suitsLine(140) + caption('하루는 입고, 하루는 말리고'),
      home() + suitsLine(140) + person('mulu', { x: 245, y: 300, s: .66, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      B(40, 40, '완전히 마르니 쾌적!', { tail: 'bl', size: 28 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'point', expr: 'sparkle' }) + sparkle(110, 150, 14) +
      B(40, 70, '원단도 덜 늘어나고\n오래간대!', { tail: 'bl', size: 27 }),
      home() + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'up', expr: 'happy' }) + catchDog({ x: 360, y: 390, s: .7, expr: 'happy' }) +
      B(10, 40, '오늘은\n민트 차례!', { tail: 'bl', size: 28 }) + B(320, 200, '멍!', { tail: 'bl', size: 30 }),
      tipPanel(suitsLine(120),
        '물루 TIP · 수영복 두 벌 돌려 입기', '수영복이 두 벌이면 번갈아 입어요.\n하루 쉬며 완전히 마르면 덜 늘어나고\n냄새도 덜 나서 더 오래 입어요.'),
    ] },

  // ════ EP.215 동네 도장 하나 더 (앱: 체크인 · 인증하기 · 첫 방문!)
  { ep: '215', title: '새해 첫 도장', teaser: '안 가 본 동네 수영장',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.3, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }) + sfx(800, 720, '쾅! 도장', { size: 60, rot: 10 }),
    panels: [
      street('#DDEBFF') + snowflakes() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'wave', expr: 'happy', prop: G(PROPS.swimBag(60, 120, .7)) }) +
      caption('새해 목표 하나') + B(40, 80, '안 가 본 수영장 가기!', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, checkin2('달무리 구민수영장'), { tab: '탐색' }) + hands(245, 440, 1) +
      caption('근처 배너 「인증하기」'),
      appBg('#F3EEFF') + appPhone(145, 92, 1.0, certPhoto('달무리 구민수영장'), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('GPS + 입장권 사진'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, stampTown(6, 9), { tab: '탐색', plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「첫 방문!」'),
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) +
      B(40, 340, '여긴 천장이 높다~', { tail: 'none', size: 29 }),
      street('#DDEBFF') + person('mulu', { x: 150, y: 240, s: .76, outfit: 'hoodie', arms: 'phone', expr: 'happy', prop: G(PROPS.phone(68, 30, .9)) }) + person('dad', { x: 360, y: 240, s: .76, outfit: 'casual', arms: 'down', expr: 'flat' }) +
      B(10, 40, '9곳 중 6곳!', { tail: 'bl', size: 28 }) + B(290, 140, '나머지 셋은?', { tail: 'br', size: 24 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'fist', expr: 'determined' }) + sparkle(110, 150, 14) +
      B(40, 70, '이번 달 안에\n다 찍는다!', { tail: 'bl', size: 29 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'sparkle' }) + waterFront(230, .85, 330),
        '물루 TIP · 새 수영장 도장 찍기', '물루 앱 수영장 근처 배너 → 「인증하기」\nGPS와 입장권 사진이면 「첫 방문!」\n「우리 동네 N곳 중 M곳 도장」도 확인해요.'),
    ] },
];
