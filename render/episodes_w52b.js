// 물루의 수영일기 EP.188~194 (2026-12 넷째 주 게시분, 컷 8장)
const L = require('./w52_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, garage, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, appPhone, hands, PINK, appBg, bubbles, underwater, lying, speed, cafe,
  ln, tag, heart, tree, santaHat, snowflakes, towelS, frozenTowel, bigBag, clock, entrance,
  myRank2, siegeHot3, siegeMap3, meetMake2, meetList4, crewTab3 } = L;
const garageR = () => garage().replace('x="245" y="90"','x="465" y="90"').replace('text-anchor="middle">태랑','text-anchor="end">태랑');
const garageL = () => garage().replace('x="245" y="90"','x="25" y="90"').replace('text-anchor="middle">태랑','text-anchor="start">태랑');


const momP = (o) => PINK(person('mom', o));
const momHead = (x, y, s, o = {}) => PINK(swimHead('mom', x, y, s, o));

module.exports = [
  // ════ EP.188 한 팔 자유형
  { ep: '188', title: '한 팔 자유형', teaser: '팔 하나로 배우는 것',
    cover: { char: swimmer({ expr: 'determined', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'wave', expr: 'determined' }) + sfx(820, 720, '한 팔만!', { size: 64, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'worried' }) + waterFront(262) +
      caption('자유형이 늘 바쁘다') + B(60, 340, '팔이 정신없이 돌아…', { tail: 'none', size: 28 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'wink' }) +
      B(20, 40, '한 팔씩 따로\n연습해 봐~', { tail: 'bl', size: 28 }),
      underwater() + lying(250, 300, .6, { expr: 'determined', arms: 'wave' }) + bubbles([[440, 250, 10], [455, 220, 7]]) +
      caption('한 팔은 앞으로 쭉 뻗어 두고'),
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('숨은 젓는 팔 쪽으로') + sfx(245, 430, '젓고— 후!', { size: 50, rot: -4, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'shock' }) + waterFront(262) + sweat(320, 170) +
      B(50, 340, '왼팔은 왜 이렇게 어색해?!', { tail: 'none', size: 26 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'happy' }) +
      B(20, 40, '그래서 하는 거야!\n25m씩 번갈아~', { tail: 'bl', size: 27 }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'sparkle' }) + swimHead('yoonseul', 150, 222, .56, { gog: 'eyes', expr: 'wink' }) + waterFront(262) + sparkle(245, 110, 14) +
      B(50, 340, '두 팔로 하니 여유롭다!', { tail: 'none', size: 29 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 한 팔 자유형 연습', '한 팔은 앞으로 뻗어 두고 다른 팔만 저어요.\n숨은 젓는 팔 쪽으로, 몸 굴리기도 함께!\n25m씩 양쪽을 번갈아 연습해요.'),
    ] },

  // ════ EP.189 아빠의 질문 (앱: 챌린지 탭 → 랭킹 · 내 수영장 순위 · 전국 상위 N% · 내 강점)
  { ep: '189', title: '아빠의 질문', teaser: '“너는 뭘 잘하냐?”',
    cover: { char: swimmer({ expr: 'worried', arms: 'down', gog: 'eyes' }) },
    titleArt: person('dad', { x: 400, y: 800, s: 1.25, outfit: 'coverall', arms: 'point', expr: 'flat' }) + person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'hoodie', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, 1.1)) }),
    panels: [
      garageR() + person('dad', { x: 150, y: 240, s: .78, outfit: 'coverall', arms: 'point', expr: 'flat' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'hoodie', arms: 'down', expr: 'normal' }) +
      B(10, 40, '너는 수영에서\n뭘 잘하냐?', { tail: 'bl', size: 27 }),
      garageR() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'worried' }) + sweat(330, 160) +
      B(40, 40, '빠르지도… 멀리도…\n음…?', { tail: 'bl', size: 27 }),
      appBg() + appPhone(145, 92, 1.0, myRank2(false), { tab: '챌린지' }) + hands(245, 440, 1) +
      caption('챌린지 탭 → 「랭킹」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, myRank2(true), { tab: '챌린지' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「내 강점」') + sfx(410, 340, '꾸준왕!', { size: 42, rot: 10, color: '#E07A5F' }),
      garageR() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) +
      B(40, 40, '나 일관성 1등!\n전국 상위 21%래!', { tail: 'bl', size: 27 }),
      garageR() + person('dad', { x: 245, y: 240, s: .84, outfit: 'coverall', arms: 'down', expr: 'flat' }) +
      B(40, 40, '꾸준한 게\n제일 어려운 거다.', { tail: 'bl', size: 29 }),
      garageL() + person('dad', { x: 150, y: 240, s: .78, outfit: 'coverall', arms: 'down', expr: 'proud' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'hoodie', arms: 'up', expr: 'happy' }) + heart(255, 150, 1.4) +
      B(260, 40, '칭찬이지?!', { tail: 'br', size: 28 }),
      tipPanel(swimHead('mulu', 245, 196, .56, { gog: 'eyes', expr: 'sparkle' }) + waterFront(230, .85, 330),
        '물루 TIP · 내 강점 찾기', '물루 앱 챌린지 탭 → 「랭킹」\n내 수영장 순위·「전국 상위 N%」와 함께\n「내 강점」에서 나만의 호칭도 확인해요.'),
    ] },

  // ════ EP.190 5초 뒤에 출발
  { ep: '190', title: '5초 뒤에 출발', teaser: '바로 따라 출발했더니',
    cover: { char: swimmer({ expr: 'shock', arms: 'up', gog: 'eyes' }) },
    titleArt: clock(420, 860, 2.4, 12, 1) + sfx(760, 860, '하나, 둘…\n다섯!', { size: 56, rot: 8 }),
    panels: [
      pool(240) + swimHead('yoonseul', 300, 222, .58, { gog: 'eyes', expr: 'happy' }) + swimHead('mulu', 120, 222, .6, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('윤슬이 출발하자마자') + B(140, 340, '나도 바로!', { tail: 'none', size: 30 }),
      underwater() + lying(330, 280, .5, { expr: 'shock' }) + G(L.ell(150, 300, 50, 18, P.skin)) +
      sfx(200, 140, '발에 꽝!', { size: 54, rot: -6 }),
      pool(240) + swimHead('yoonseul', 330, 222, .58, { gog: 'head', expr: 'shock' }) + swimHead('mulu', 200, 222, .58, { gog: 'head', expr: 'cry' }) + waterFront(262) +
      B(40, 340, '미안… 너무 붙었어…', { tail: 'none', size: 29 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'wink' }) +
      B(20, 40, '앞사람 출발하고\n5초 뒤에 가는 거야~', { tail: 'bl', size: 26 }),
      bg('#F1FBF9') + clock(245, 250, 1.8, 12, 1) + caption('하나, 둘, 셋, 넷, 다섯!'),
      pool(240) + swimHead('mulu', 120, 222, .6, { gog: 'eyes', expr: 'smile' }) + swimHead('yoonseul', 380, 222, .54, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('간격 넉넉히') + sfx(245, 430, '슝— 슝—', { size: 50, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('mulu', { x: 245, y: 230, s: .78, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + sparkle(100, 120, 14) +
      B(40, 40, '빠른 분은 벽에서\n먼저 보내 드리기!', { tail: 'bl', size: 26 }),
      tipPanel(clock(150, 190, .9, 12, 1) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 같은 레인 출발 간격', '같은 레인에서 출발할 땐 앞사람이 출발하고\n5초쯤 뒤에 출발해요.\n뒤에 빠른 사람이 있으면 벽에서 먼저 보내요.'),
    ] },

  // ════ EP.191 크리스마스 접전 (앱: 탐색 상단 🏰 → 점령전 모드 · 🔥 접전 중인 수영장)
  { ep: '191', title: '크리스마스 접전', teaser: '선물은 우리 수영장',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: tree(380, 860, 1.8) + person('mulu', { x: 740, y: 800, s: 1.2, outfit: 'swim', cap: true, gog: 'head', arms: 'fist', expr: 'determined' }),
    panels: [
      home() + tree(400, 330, .9) + person('mulu', { x: 180, y: 240, s: .8, outfit: 'hoodie', arms: 'phone', expr: 'shock', prop: G(PROPS.phone(68, 30, .9)) }) +
      caption('크리스마스 아침') + B(40, 70, '어? 구름다리\n수영장이…', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, siegeHot3(false), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('탐색 상단 🏰 → 점령전 모드'),
      appBg('#FFF0EC') + appPhone(145, 92, 1.0, siegeMap3(false), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('「🔥 접전 중인 수영장」') + sfx(410, 330, '접전!', { size: 46, rot: 10, color: '#E07A5F' }),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'fist', expr: 'determined' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'fist', expr: 'determined' }) + santaHat(360, 150, .6) +
      B(10, 40, '크리스마스에도\n수영 가자!', { tail: 'bl', size: 27 }),
      pool(240) + swimHead('mulu', 150, 222, .58, { gog: 'eyes', expr: 'determined' }) + swimHead('yoonseul', 330, 222, .56, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('구름다리 수영장에서') + sfx(245, 430, '물빛 차곡차곡!', { size: 44, rot: -4, color: '#3F8FB8' }),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, siegeHot3(true), { tab: '탐색', plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) + sparkle(400, 120, 12) +
      caption('우리 크루가 지켰다!'),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'up', expr: 'sparkle' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'up', expr: 'sparkle' }) + santaHat(360, 150, .6) + heart(255, 150, 1.4) +
      B(40, 40, '최고의 크리스마스 선물!', { tail: 'none', size: 27 }),
      tipPanel(tree(150, 200, .6) + swimHead('mulu', 330, 200, .5, { gog: 'eyes', expr: 'determined' }) + waterFront(240, .85, 330),
        '물루 TIP · 접전 중인 수영장 지키기', '물루 앱 탐색 상단 🏰 → 「🏰 점령전 모드」\n「🔥 접전 중인 수영장」에서 크루와 함께\n물빛을 쌓아 수영장을 지켜요.'),
    ] },

  // ════ EP.192 꽁꽁 언 수건
  { ep: '192', title: '꽁꽁 언 수건', teaser: '차에 두고 깜빡했더니',
    cover: { char: swimmer({ expr: 'shock', arms: 'spread', gog: 'eyes' }) },
    titleArt: frozenTowel(420, 880, 2.6) + person('dad', { x: 780, y: 800, s: 1.2, outfit: 'coverall', arms: 'hips', expr: 'flat' }),
    panels: [
      street('#DDE6F5') + snowflakes() + G(PROPS.car(245, 410, 1.1)) + person('mulu', { x: 120, y: 240, s: .7, outfit: 'hoodie', arms: 'wave', expr: 'happy' }) +
      caption('아빠 차로 수영장 갔다 온 날') + B(220, 90, '가방은 내일 꺼내지~', { tail: 'bl', size: 25 }),
      garageR() + snowflakes() + person('dad', { x: 245, y: 240, s: .84, outfit: 'coverall', arms: 'hold', expr: 'flat' }) + frozenTowel(245, 360, .8) +
      caption('다음 날 아침, 정비소') + B(40, 80, '이거 뭐냐.', { tail: 'bl', size: 30 }),
      bg('#EAF6FF') + frozenTowel(245, 270, 2) + sfx(245, 460, '꽁꽁!', { size: 64, rot: -4, color: '#5B7FD6' }),
      garageR() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'shock' }) + sweat(330, 160) +
      B(40, 40, '수영복도… 얼었어?!', { tail: 'bl', size: 29 }),
      garageR() + person('dad', { x: 245, y: 240, s: .84, outfit: 'coverall', arms: 'point', expr: 'flat' }) +
      B(20, 40, '젖은 건 차에 두지 마라.\n여름엔 냄새 난다.', { tail: 'bl', size: 26 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'hold', expr: 'smile' }) + towelS(380, 330, .8) +
      caption('집 오면 바로 헹구기'),
      home() + ln('M80,120 H410', 4, '#9A93A8') + towelS(170, 170, .9) + towelS(330, 170, .9, '#7FC9EC') + catchDog({ x: 380, y: 340, s: .58, pose: 'sit', expr: 'happy' }) +
      caption('그다음 바로 널기') + B(310, 230, '멍!', { tail: 'bc', size: 28 }),
      tipPanel(frozenTowel(150, 200, .8) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 젖은 수영용품 챙기기', '젖은 수영복·수건은 차에 두지 마요.\n집에 오면 바로 꺼내 헹군 뒤 널어 말리기!\n추운 날엔 얼고, 더운 날엔 냄새가 나요.'),
    ] },

  // ════ EP.193 송년 수모임 (앱: 크루 탭 → 모임 만들기 · 함께 수영해요 🏊)
  { ep: '193', title: '송년 수모임', teaser: '올해 마지막은 다 같이',
    cover: { char: swimmer({ expr: 'happy', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('yoonseul', { x: 300, y: 800, s: 1.1, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 540, y: 800, s: 1.1, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'sparkle' }) + momP({ x: 780, y: 800, s: 1.1, outfit: 'swim', cap: true, gog: 'head', arms: 'wave', expr: 'happy' }),
    panels: [
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) +
      caption('올해도 며칠 안 남았다') + B(40, 70, '다 같이 마지막\n수영 어때?', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, crewTab3(), { tab: '크루' }) + hands(245, 440, 1) +
      caption('크루 탭 → 「모임 만들기」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, meetMake2(false), { tab: '크루', plus: false }) + hands(245, 440, 1) +
      caption('이름·수영장·날짜만 정하면 끝') + sfx(410, 330, '톡톡!', { size: 46, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, meetList4(), { tab: '크루', plus: false }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('「함께 수영해요 🏊」에 올라감'),
      pool(240) + swimHead('mulu', 150, 222, .56, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 260, 222, .54, { gog: 'eyes', expr: 'wink' }) + momHead(370, 222, .54, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('토요일 AM 7:00') + B(60, 340, '하나도 안 춥다!', { tail: 'none', size: 30 }),
      lockers() + person('yoonseul', { x: 120, y: 230, s: .7, outfit: 'trend', arms: 'wave', expr: 'happy' }) + person('mulu', { x: 250, y: 230, s: .7, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }) + momP({ x: 380, y: 230, s: .7, outfit: 'apron', arms: 'wave', expr: 'happy' }) +
      B(40, 30, '올해 수고했어!', { tail: 'none', size: 30 }),
      cafe() + person('mulu', { x: 245, y: 250, s: .82, outfit: 'casual', arms: 'hold', expr: 'happy' }) + heart(370, 150, 1.4) +
      B(40, 40, '내년에도\n같이 헤엄치자!', { tail: 'bl', size: 28 }),
      tipPanel(swimHead('mulu', 170, 190, .5, { gog: 'eyes', expr: 'happy' }) + swimHead('yoonseul', 330, 190, .5, { gog: 'eyes', expr: 'wink' }) + waterFront(230, .85, 330),
        '물루 TIP · 수모임 만들기', '물루 앱 크루 탭 → 「모임 만들기」\n이름·수영장·날짜만 정하면 끝!\n「함께 수영해요 🏊」 목록에 올라가요.'),
    ] },

  // ════ EP.194 배영도 굴려요
  { ep: '194', title: '배영도 굴려요', teaser: '판자처럼 누웠더니',
    cover: { char: swimmer({ expr: 'worried', arms: 'up', gog: 'eyes' }) },
    titleArt: person('mulu', { x: 420, y: 790, s: 1.35, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'worried' }) + sfx(820, 720, '데굴~', { size: 70, rot: 10 }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('배영 25m') + B(60, 340, '판자처럼 꼿꼿하게!', { tail: 'none', size: 29 }),
      pool(240) + swimHead('mulu', 245, 226, .62, { gog: 'eyes', expr: 'cry' }) + waterFront(262) + sweat(320, 170) +
      B(50, 340, '어깨가 너무 아파…', { tail: 'none', size: 30 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'hips', expr: 'flat' }) +
      caption('옆 레인의 아빠') + B(40, 70, '배영도 몸을\n굴려야 한다.', { tail: 'bl', size: 30 }),
      poolDeck(400) + person('dad', { x: 245, y: 220, s: .8, outfit: 'trunks', arms: 'wave', expr: 'flat' }) +
      caption('팔 들어가는 쪽 어깨가 쑥') + sfx(390, 130, '데굴~', { size: 50, rot: 8 }),
      underwater() + `<g transform="translate(250,300) rotate(-90)">${L.person('mulu', { s: .6, outfit: 'swim', cap: true, gog: 'eyes', arms: 'wave', expr: 'determined' })}</g>` + bubbles([[120, 260, 10], [100, 230, 7]]) +
      caption('머리는 가만히, 천장 보기'),
      pool(240) + swimHead('mulu', 245, 222, .62, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + speed(160, 200) +
      sfx(245, 430, '데굴— 데굴—', { size: 50, rot: -4, color: '#3F8FB8' }),
      poolDeck(400) + person('dad', { x: 150, y: 220, s: .76, outfit: 'trunks', arms: 'down', expr: 'flat' }) + person('mulu', { x: 360, y: 230, s: .72, outfit: 'swim', cap: true, gog: 'head', arms: 'up', expr: 'happy' }) +
      B(250, 50, '어깨가 편해!', { tail: 'br', size: 28 }),
      tipPanel(lying(250, 190, .42, { expr: 'happy', arms: 'wave' }) + bubbles([[90, 150, 10], [70, 120, 7]]),
        '물루 TIP · 배영 몸 굴리기', '배영도 어깨를 좌우로 굴리며 저어요.\n팔이 들어가는 쪽 어깨가 살짝 내려가게!\n머리는 움직이지 않고 천장을 봐요.'),
    ] },
];
