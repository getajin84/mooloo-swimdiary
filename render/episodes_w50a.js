// 물루의 수영일기 EP.139~145 (2026-12 둘째 주 게시분, 컷 8장)
const L = require('./w50_lib');
const { P, LINE, sh, path, ell, ln, person, catchDog, PROPS, PW, PH, caption, sfx, sweat, sparkle, bg, pool, home, lockers, street, swimmer,
  B, waterFront, tipPanel, swimHead, G, office, poolDeck, shop, AP, AM, appPhone, hands, desk,
  PINK, appBg, bubbles, underwater, lying, kick, speed, bus, calendar,
  snowflakes, ladderPool, thermoBig, basket, whistle, handShape, recordQuick, recordDone3, chalMonth } = L;

const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.139 벽을 차고 슝
  { ep: '139', title: '벽을 차고 슝', teaser: '아빠는 벽 한 번에 10m',
    cover: { char: swimmer({ expr: 'determined', arms: 'up', gog: 'eyes' }) },
    titleArt: person('dad', { x: 420, y: 790, s: 1.35, outfit: 'trunks', arms: 'up', expr: 'flat' }) + sfx(820, 720, '슝—!', { size: 80, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('25m 출발 준비') + B(80, 340, '벽 차고… 출발!', { tail: 'none', size: 30 }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'shock' }) + waterFront(262) + sweat(390, 170) +
      sfx(200, 430, '퐁… 겨우 3m?', { size: 46, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'hips', expr: 'flat' }) +
      caption('옆 레인의 아빠') + B(40, 70, '벽은 물속에서\n차는 거다.', { tail: 'bl', size: 30 }),
      underwater() + lying(300, 300, .6, { expr: 'determined' }) + bubbles([[440, 250, 12], [455, 215, 8], [445, 185, 6]]) +
      caption('물속으로 쏙, 양발로 꾹!'),
      underwater() + lying(220, 300, .6, { expr: 'sparkle' }) + speed(460, 270) + G(ln('M360,250 h90 M380,290 h100 M360,330 h80', 4, '#fff')) +
      caption('팔은 머리 위로 모아 쭉') + sfx(245, 470, '쭈우욱—', { size: 46, rot: -4, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 120, 222, .6, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(420, 200) +
      sfx(330, 430, '10m 슝—!', { size: 52, rot: -6, color: '#5BB8E0' }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) +
      B(10, 40, '…좀 되네.', { tail: 'bl', size: 28 }) + B(260, 120, '아빠 최고!', { tail: 'br', size: 28 }),
      tipPanel(lying(250, 190, .42, { expr: 'happy' }) + bubbles([[420, 160, 10], [440, 130, 7]]),
        '물루 TIP · 벽 차고 출발하기', '얼굴을 물에 넣고 양발로 벽을 꾹 밀어요.\n팔은 머리 위로 모아 귀 뒤에 붙이고 쭉!\n물 위보다 물속에서 밀어야 멀리 가요.'),
    ] },

  // ════ EP.140 꽁꽁 손으로 기록 (앱: 수영 기록 등록 · 🏊 간편 · 기록 완료)
  { ep: '140', title: '꽁꽁 손으로 기록', teaser: '정류장에서 톡톡, 기록 끝',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 440, y: 790, s: 1.35, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }) + sfx(820, 700, '톡톡!', { size: 70, rot: 10, color: '#0E9F93' }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('오늘은 1km 완주!') + B(90, 340, '기록해 둬야지~', { tail: 'none', size: 30 }),
      street('#DDE6F5') + snowflakes() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'worried' }) + sweat(330, 200) +
      caption('버스 정류장, 영하 7도') + B(120, 70, '손이 꽁꽁…', { tail: 'bl', size: 30 }),
      appBg() + appPhone(145, 92, 1.0, recordQuick(false), { plus: false }) + hands(245, 440, 1) +
      caption('「수영 기록 등록」 · 🏊 간편'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, recordQuick(true), { plus: false }) + hands(245, 440, 1) +
      caption('왕복 수·시간만') + sfx(410, 330, '톡톡!', { size: 46, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, recordDone3(), { plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) + sparkle(400, 120, 12) +
      caption('「기록 완료」'),
      bus() + person('mulu', { x: 245, y: 250, s: .84, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) +
      B(90, 30, '이전보다 11%\n더 멀리래!', { tail: 'bl', size: 28 }),
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'hips', expr: 'smile' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      B(10, 40, '그 언 손으로\n뭐 했어?', { tail: 'bl', size: 27 }) + B(280, 140, '기록!', { tail: 'br', size: 28 }),
      tipPanel(swimHead('mulu', 245, 168, .62, { gog: 'eyes', expr: 'happy' }) + waterFront(210, .85, 330) + sparkle(110, 90, 12),
        '물루 TIP · 간편하게 기록하기', '물루 앱 「수영 기록 등록」 → 🏊 간편\n왕복 수·시간만 넣으면 「기록 완료」!\n페이스와 「이전보다 N% 더 멀리」도 보여요.'),
    ] },

  // ════ EP.141 첫 입수가 차가워
  { ep: '141', title: '첫 입수가 차가워', teaser: '겨울 아침, 발끝부터 덜덜',
    cover: { char: swimmer({ expr: 'shock', arms: 'spread', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'spread', expr: 'shock' }) + thermoBig(820, 800, 2),
    panels: [
      street('#DDE6F5') + snowflakes() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'fist', expr: 'determined' }) +
      caption('영하의 새벽') + B(150, 70, '그래도 간다!', { tail: 'bl', size: 30 }),
      ladderPool(260) + person('mulu', { x: 180, y: 190, s: .74, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'worried' }) + sweat(240, 170) +
      B(150, 30, '물… 차갑겠지?', { tail: 'bl', size: 28 }),
      ladderPool(260) + person('mulu', { x: 180, y: 190, s: .74, outfit: 'swim', cap: true, gog: 'eyes', arms: 'up', expr: 'determined' }) +
      sfx(260, 470, '에잇, 그냥 풍덩—', { size: 40, rot: -6 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'worried' }) +
      B(20, 40, '잠깐! 갑자기 뛰어들면\n몸이 깜짝 놀라~', { tail: 'bl', size: 25 }),
      poolDeck(400) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'smile' }) + sfx(390, 140, '촵 촵', { size: 44, rot: 8, color: '#5BB8E0' }) +
      caption('발 → 다리 → 팔 → 가슴'),
      ladderPool(260) + swimHead('mulu', 200, 262, .6, { gog: 'head', expr: 'smile' }) + waterFront(300) +
      caption('사다리로 천천히') + B(40, 380, '후— 숨 내쉬고~', { tail: 'none', size: 30 }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 150, 222, .58, { gog: 'eyes', expr: 'wink' }) + waterFront(262) + sparkle(245, 110, 14) +
      B(50, 340, '어? 금방 괜찮아졌다!', { tail: 'none', size: 28 }),
      tipPanel(thermoBig(160, 160, .9) + swimHead('mulu', 330, 200, .5, { gog: 'head', expr: 'smile' }) + waterFront(240, .85, 330),
        '물루 TIP · 물이 차갑게 느껴질 때', '뛰어들지 말고 사다리로 천천히 들어가요.\n발→다리→팔→가슴 순서로 물 묻히기.\n어지럽거나 가슴이 답답하면 바로 나와요.'),
    ] },

  // ════ EP.142 12월은 바빠서 (앱: 챌린지 · 이달의 챌린지 참가하기)
  { ep: '142', title: '12월은 바빠서', teaser: '송년회 사이사이, 물에 들어가기',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'office', arms: 'face', expr: 'worried' }) + calendar(800, 760, 1.5, [1, 3, 7, 9, 12]),
    panels: [
      office() + person('mulu', { x: 245, y: 230, s: .84, outfit: 'office', arms: 'face', expr: 'worried' }) + sweat(330, 200) +
      caption('12월 달력을 보니') + B(110, 70, '송년회, 송년회,\n또 송년회…', { tail: 'bl', size: 27 }),
      desk() + calendar(245, 250, 1.8, [2, 11]) +
      B(90, 30, '이번 달 수영… 2번?', { tail: 'none', size: 30 }),
      appBg() + appPhone(145, 92, 1.0, chalMonth(false), { tab: '챌린지' }) + hands(245, 440, 1) +
      caption('챌린지 탭 · 이달의 챌린지'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, chalMonth(true), { tab: '챌린지' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「참가하기」 톡!') + sfx(410, 330, '시작!', { size: 46, rot: 10, color: '#0E9F93' }),
      poolDeck(400) + person('yoonseul', { x: 150, y: 220, s: .74, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'determined' }) +
      B(10, 30, '나도 참가했어~', { tail: 'bl', size: 26 }) + B(280, 120, '같이 가자!', { tail: 'br', size: 27 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + speed(160, 190) +
      caption('송년회 없는 날엔 꼭!') + sfx(245, 430, '짧게라도 30분!', { size: 44, rot: -4, color: '#5BB8E0' }),
      home() + person('mulu', { x: 220, y: 240, s: .84, outfit: 'hoodie', arms: 'up', expr: 'happy' }) + catchDog({ x: 400, y: 340, s: .55, pose: 'sit', expr: 'happy' }) + sparkle(90, 130, 12) +
      B(40, 30, '목표가 보이니까\n또 가게 돼!', { tail: 'bl', size: 27 }) + B(340, 190, '멍!', { tail: 'bc', size: 28 }),
      tipPanel(calendar(150, 150, .85, [0, 2, 4, 7]) + swimHead('mulu', 340, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 이달의 챌린지', '물루 앱 챌린지 탭 → 이달의 챌린지 「참가하기」\n바쁜 달일수록 짧게라도 자주 가기!\n목표가 보이면 한 번 더 가게 돼요.'),
    ] },

  // ════ EP.143 킥판은 제자리에
  { ep: '143', title: '킥판은 제자리에', teaser: '풀사이드의 킥판 함정',
    cover: { char: swimmer({ expr: 'worried', arms: 'face', gog: 'head' }) },
    titleArt: person('mulu', { x: 380, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'smile', prop: kick(0, 118, .7) }) + basket(800, 900, 2, 4),
    panels: [
      pool(240) + kick(170, 250, .7) + swimHead('mulu', 260, 222, .62, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('킥판 연습 끝!') + B(110, 340, '휴~ 다리 뻐근', { tail: 'none', size: 30 }),
      poolDeck(400) + person('mulu', { x: 160, y: 220, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'down', expr: 'smile' }) + kick(390, 372, .55, 80) +
      caption('킥판은 대충 여기…'),
      poolDeck(400) + momP({ x: 300, y: 220, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'spread', expr: 'shock' }) + kick(340, 384, .55, 80) +
      sfx(200, 120, '어이쿠!!', { size: 54, rot: -8, color: '#E07A5F' }),
      poolDeck(400) + momP({ x: 150, y: 220, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'hips', expr: 'angry' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'worried' }) + sweat(420, 200) +
      B(10, 30, '이거 누구 킥판이야!', { tail: 'bl', size: 26 }) + B(280, 120, '제… 제 거…', { tail: 'br', size: 25 }),
      poolDeck(400) + person('mulu', { x: 180, y: 220, s: .78, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'determined', prop: kick(0, 118, .55) }) + basket(390, 360, .9) +
      caption('쓴 킥판은 바구니로') + sfx(400, 240, '쏙!', { size: 50, rot: 8 }),
      poolDeck(400) + basket(245, 330, 1.5, 4) + sparkle(100, 260, 12) + sparkle(390, 250, 12) +
      B(70, 60, '풀부이도, 패들도\n제자리에!', { tail: 'none', size: 30 }),
      poolDeck(400) + momP({ x: 150, y: 220, s: .76, outfit: 'swim', cap: true, gog: 'head', arms: 'hips', expr: 'proud' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(10, 30, '그래야지~', { tail: 'bl', size: 28 }) + B(240, 110, '넘어지면\n큰일이니까!', { tail: 'br', size: 26 }),
      tipPanel(basket(160, 270, 1.1, 3) + kick(350, 200, .8),
        '물루 TIP · 쓴 도구는 제자리에', '킥판·풀부이는 쓰고 나서 제자리 바구니에!\n풀사이드에 두면 누가 걸려 넘어질 수 있어요.\n다음 사람도 바로 찾을 수 있고요.'),
    ] },

  // ════ EP.144 엄마의 배영 팔
  { ep: '144', title: '엄마의 배영 팔', teaser: '손등으로 철썩, 물보라 대폭발',
    cover: { char: swimmer({ expr: 'happy', arms: 'up', gog: 'head' }) },
    titleArt: momP({ x: 440, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'wave', expr: 'sparkle' }) + sfx(820, 700, '철썩!', { size: 76, rot: 10, color: '#5BB8E0' }),
    panels: [
      poolDeck(400) + momP({ x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'determined' }) +
      caption('엄마의 새 도전') + B(150, 70, '오늘은 배영이다!', { tail: 'bl', size: 28 }),
      pool(240) + momHead(245, 222, .66, { gog: 'head', expr: 'shock' }) + waterFront(262) +
      caption('손등으로 물을 탁') + sfx(245, 130, '철썩! 철썩!', { size: 50, rot: -6, color: '#5BB8E0' }),
      pool(240) + momHead(245, 222, .66, { gog: 'head', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(90, 340, '물보라가 얼굴로…', { tail: 'none', size: 30 }),
      poolDeck(400) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'point', expr: 'smile' }) +
      B(30, 40, '엄마, 새끼손가락부터\n쏙 넣어 봐!', { tail: 'bl', size: 26 }),
      bg('#EAF6FF') + `<g transform="translate(245,230) rotate(165)">${handShape(0, 0, 1.9, true)}</g>` + waterFront(350) +
      caption('새끼손가락부터 쏙') + sfx(390, 470, '쏙—', { size: 50, rot: 8, color: '#3F8FB8' }),
      pool(240) + momHead(245, 222, .66, { gog: 'head', expr: 'determined' }) + waterFront(262) +
      caption('팔은 귀 옆으로 쭉') + sfx(245, 430, '쏙… 쏙…', { size: 46, rot: -4, color: '#5BB8E0' }),
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'up', expr: 'sparkle' }) + person('dad', { x: 360, y: 250, s: .76, outfit: 'coverall', arms: 'hips', expr: 'flat' }) +
      B(10, 40, '물보라가 사라졌어!', { tail: 'bl', size: 26 }) + B(260, 140, '…조용하더군.', { tail: 'br', size: 26 }),
      tipPanel(momHead(245, 170, .6, { gog: 'head', expr: 'happy' }) + waterFront(210, .85, 330) + sparkle(110, 90, 12),
        '물루 TIP · 배영 팔 넣기', '팔은 귀 옆을 스치듯 머리 위로 쭉 뻗어요.\n손바닥은 바깥을 보고 새끼손가락부터 입수!\n손등으로 치면 물보라가 크게 튀어요.'),
    ] },

  // ════ EP.145 삑! 호루라기
  { ep: '145', title: '삑! 호루라기', teaser: '안전요원이 부르면 일단 멈춤',
    cover: { char: swimmer({ expr: 'shock', arms: 'up', gog: 'eyes' }) },
    titleArt: person('guard', { x: 420, y: 790, s: 1.35, outfit: 'guard', arms: 'point', expr: 'smile' }) + whistle(820, 760, 2),
    panels: [
      pool(240) + swimHead('mulu', 260, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + speed(160, 190) +
      caption('오늘은 쉬지 않고 쭉!') + sfx(245, 430, '촥촥촥!', { size: 46, rot: -4, color: '#5BB8E0' }),
      poolDeck(400) + person('guard', { x: 300, y: 220, s: .8, outfit: 'guard', arms: 'point', expr: 'determined', flip: true }) + whistle(390, 160, 1) +
      sfx(140, 120, '삐익—!', { size: 56, rot: -8, color: '#E07A5F' }),
      pool(240) + swimHead('mulu', 260, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + speed(160, 190) +
      caption('물속의 물루') + B(60, 340, '조금만 더…! (못 들음)', { tail: 'none', size: 27 }),
      pool(240) + swimHead('yoonseul', 140, 222, .58, { gog: 'head', expr: 'worried' }) + swimHead('mulu', 350, 222, .58, { gog: 'eyes', expr: 'shock' }) + waterFront(262) +
      B(20, 330, '물루야! 멈춰~!', { tail: 'none', size: 30 }),
      poolDeck(400) + person('guard', { x: 245, y: 220, s: .8, outfit: 'guard', arms: 'hold', expr: 'smile' }) +
      B(20, 40, '옆 레인에 몸이 안 좋은\n분이 있어서요~', { tail: 'bl', size: 25 }),
      poolDeck(400) + person('mulu', { x: 245, y: 220, s: .82, outfit: 'swim', cap: true, gog: 'head', arms: 'face', expr: 'worried' }) + sweat(330, 190) +
      B(90, 40, '몰랐어요,\n벽에서 기다릴게요!', { tail: 'bl', size: 26 }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 150, 222, .58, { gog: 'eyes', expr: 'smile' }) + waterFront(262) + sparkle(245, 110, 14) +
      caption('안내가 끝나고') + B(70, 340, '이제 다시 출발~', { tail: 'none', size: 30 }),
      tipPanel(whistle(150, 150, 1.4) + swimHead('mulu', 340, 200, .5, { gog: 'head', expr: 'smile' }) + waterFront(240, .85, 330),
        '물루 TIP · 호루라기가 울리면', '안전요원의 호루라기·안내가 들리면\n일단 멈추고 벽 쪽에서 안내를 들어요.\n수영 중에도 가끔 주변을 확인하기!'),
    ] },
];
