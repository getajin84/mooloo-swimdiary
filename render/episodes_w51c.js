// 물루의 수영일기 EP.174~180 (2026-12 셋째 주 게시분, 컷 8장)
const L = require('./w51_lib');
const { P, LINE, person, catchDog, PROPS, caption, sfx, sweat, sparkle, bg, pool, home, street, lockers, garage, swimmer,
  B, waterFront, tipPanel, swimHead, G, poolDeck, AP, AM, appPhone, hands, PINK, appBg, bubbles, underwater, lying, cafe, restaurant,
  ln, tag, heart, stink, showerRoom, gogglesC, towelS, spinRoom, redBowl, infinity, wiper, handShape,
  swimfood3, crewSearch, lounge3, myInfoWallet, wallet, muluCenter } = L;

const momP = (o) => PINK(person('mom', o));
const swimsuit = (x, y, s = 1, wet = false) => G(`<g transform="translate(${x},${y}) scale(${s})"><path d="M-36,-40 L-26,-80 h10 L-6,-44 h12 L16,-80 h10 L36,-40 Q40,0 30,40 L12,60 Q0,50 -12,60 L-30,40 Q-40,0 -36,-40Z" fill="${P.purple}" stroke="${LINE}" stroke-width="3"/></g>`) +
  (wet ? `<g opacity=".9">${[[-20, 40], [10, 52], [30, 44]].map(([a, b]) => `<path d="M${x + a * s},${y + b * s} q-5,10 0,14 q5,-4 0,-14z" fill="#7FC9EC"/>`).join('')}</g>` : '');

module.exports = [
  // ════ EP.174 수영 끝나고 팥죽 (앱: 수영장 상세 → 커뮤니티 → 🍜 스윔푸드 · 스윔푸드 등록하기)
  { ep: '174', title: '수영 끝나고 팥죽', teaser: '동지엔 뜨끈한 한 그릇',
    cover: { char: swimmer({ expr: 'happy', arms: 'up', gog: 'eyes' }) },
    titleArt: redBowl(400, 880, 2.4) + person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'hoodie', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, 1.1)) }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'happy' }) + waterFront(262) +
      caption('동지 무렵 새벽 수영') + B(80, 340, '오늘도 1km 끝!', { tail: 'none', size: 30 }),
      lockers() + person('mulu', { x: 245, y: 230, s: .82, outfit: 'hoodie', arms: 'face', expr: 'worried' }) + sweat(330, 160) +
      B(60, 40, '배고파…\n뜨끈한 거 먹고 싶다', { tail: 'bl', size: 27 }),
      appBg() + appPhone(145, 92, 1.0, swimfood3(false), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('상세 → 커뮤니티 → 「🍜 스윔푸드」'),
      street('#E8E2F6') + person('mulu', { x: 150, y: 240, s: .78, outfit: 'hoodie', arms: 'point', expr: 'sparkle' }) +
      L.sign(360, 150, '골목 팥죽집', '#FFE3D6', 180) + caption('목록에 없는 골목 가게') + B(260, 260, '여기 팥죽집!', { tail: 'bl', size: 27 }),
      restaurant() + person('mulu', { x: 150, y: 230, s: .7, outfit: 'hoodie', arms: 'hold', expr: 'happy' }) + redBowl(340, 360, 1.2) +
      sfx(330, 200, '따끈~', { size: 50, rot: 10, color: '#E07A5F' }),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, swimfood3(true), { tab: '탐색', plus: false }) + hands(245, 440, 1) +
      caption('「스윔푸드 등록하기」') + sfx(410, 330, 'NEW!', { size: 44, rot: 10, color: '#0E9F93' }),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'hips', expr: 'proud' }) +
      B(10, 40, '팥죽집 누가 올렸어?\n완전 맛있던데!', { tail: 'bl', size: 25 }) + B(300, 150, '나야 나~', { tail: 'br', size: 27 }),
      tipPanel(redBowl(160, 190, .9) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 스윔푸드 등록하기', '물루 앱 수영장 상세 → 커뮤니티 → 「🍜 스윔푸드」\n목록에 없는 맛집은 「스윔푸드 등록하기」로!\n수영장 친구들과 같이 나눠 봐요.'),
    ] },

  // ════ EP.175 윤슬도 새벽물결 (앱: 크루 탭 → 크루 → 크루 탐색 · 초대 코드 입력 · 라운지 공지)
  { ep: '175', title: '윤슬도 새벽물결', teaser: '인플루언서, 새벽 크루에 가다',
    cover: { char: swimmer({ expr: 'sparkle', arms: 'wave', gog: 'eyes' }) },
    titleArt: person('yoonseul', { x: 380, y: 800, s: 1.25, outfit: 'trend', arms: 'phone', expr: 'wink', prop: G(PROPS.phone(68, 30, 1.1)) }) +
      person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'hoodie', arms: 'up', expr: 'sparkle' }),
    panels: [
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'point', expr: 'happy' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'down', expr: 'smile' }) +
      B(10, 40, '너네 새벽 크루\n재밌어 보여~', { tail: 'bl', size: 26 }),
      cafe() + person('mulu', { x: 245, y: 250, s: .82, outfit: 'casual', arms: 'phone', expr: 'sparkle', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(60, 40, '초대 코드 보내 줄게!', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, crewSearch(''), { tab: '크루', plus: false }) + hands(245, 440, 1) +
      caption('「크루」 → 「크루 탐색」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, crewSearch('SAEBYEOK'), { tab: '크루', plus: false }) + hands(245, 440, 1) +
      caption('「초대 코드 입력」') + sfx(410, 330, '톡톡!', { size: 46, rot: 10, color: '#0E9F93' }),
      appBg() + appPhone(145, 92, 1.0, lounge3('윤슬'), { tab: '크루' }) + hands(245, 440, 1) + sparkle(100, 150, 14) +
      caption('라운지 📌 공지'),
      pool(240) + swimHead('yoonseul', 245, 222, .66, { gog: 'head', expr: 'sleepy' }) + waterFront(262) +
      caption('토요일 AM 6:30') + B(80, 340, '새벽… 너무 일러…', { tail: 'none', size: 30 }),
      pool(240) + swimHead('yoonseul', 150, 222, .58, { gog: 'eyes', expr: 'sparkle' }) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'happy' }) + waterFront(262) + sparkle(245, 110, 14) +
      B(40, 340, '…근데 생각보다 좋다?', { tail: 'none', size: 29 }),
      tipPanel(swimHead('yoonseul', 170, 190, .5, { gog: 'eyes', expr: 'wink' }) + swimHead('mulu', 330, 190, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 초대 코드로 크루 들어가기', '물루 앱 크루 탭 → 「크루」 → 「크루 탐색」\n「초대 코드 입력」에 친구가 준 코드를 넣으면\n같은 크루에서 공지·일정을 함께 봐요.'),
    ] },

  // ════ EP.176 손으로 ∞ 그리기
  { ep: '176', title: '손으로 ∞ 그리기', teaser: '아빠의 와이퍼 수업',
    cover: { char: swimmer({ expr: 'determined', arms: 'spread', gog: 'eyes' }) },
    titleArt: infinity(420, 880, 2) + person('dad', { x: 780, y: 800, s: 1.2, outfit: 'coverall', arms: 'point', expr: 'flat' }),
    panels: [
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'worried' }) + waterFront(262) +
      caption('요즘 고민') + B(40, 330, '물을 잡는 느낌이\n하나도 없어…', { tail: 'none', size: 28 }),
      garage() + person('dad', { x: 150, y: 240, s: .78, outfit: 'coverall', arms: 'point', expr: 'flat' }) + G(PROPS.car(360, 430, .8)) +
      B(200, 100, '와이퍼 봐라.', { tail: 'bl', size: 29 }),
      bg('#EEF2F8') + wiper(245, 300, 1.8) + caption('왔다 갔다, 물을 쓱쓱') + sfx(245, 470, '슥— 슥—', { size: 50, rot: -4, color: '#3F8FB8' }),
      garage() + person('dad', { x: 245, y: 240, s: .84, outfit: 'coverall', arms: 'spread', expr: 'flat' }) +
      B(20, 40, '손바닥으로 ∞를 그려.\n그게 스컬링이다.', { tail: 'bl', size: 26 }),
      bg('#E8F6FB') + infinity(245, 250, 1.6) + handShape(150, 250, .7, true) + handShape(340, 250, .7, true) +
      caption('손목 힘 빼고 살살'),
      pool(240) + swimHead('mulu', 245, 230, .62, { gog: 'eyes', expr: 'determined' }) + waterFront(262) + infinity(150, 330, .5) + infinity(340, 330, .5) +
      caption('제자리에서 슬슬') + sfx(245, 460, '어? 몸이 뜬다!', { size: 40, rot: -4, color: '#3F8FB8' }),
      pool(240) + swimHead('mulu', 330, 222, .6, { gog: 'eyes', expr: 'sparkle' }) + waterFront(262) + sparkle(120, 110, 14) +
      B(40, 340, '물이 손에 걸린다!', { tail: 'none', size: 32 }),
      tipPanel(infinity(160, 180, .8) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 스컬링으로 물 느끼기', '손바닥으로 ∞(8자)를 그리듯 물을 살살 저어요.\n손목 힘을 빼고 손바닥 각도만 바꾸기!\n물을 잡는 감각이 생기면 젓기가 달라져요.'),
    ] },

  // ════ EP.177 캐치가 킁킁
  { ep: '177', title: '캐치가 킁킁', teaser: '나한테서 수영장 냄새가?',
    cover: { char: swimmer({ expr: 'shock', arms: 'face', gog: 'eyes' }) },
    titleArt: catchDog({ x: 420, y: 860, s: 1.6, pose: 'sit', expr: 'happy' }) + sfx(420, 700, '킁킁', { size: 70, rot: -6 }) + person('mulu', { x: 760, y: 800, s: 1.2, outfit: 'hoodie', arms: 'face', expr: 'shock' }),
    panels: [
      home() + person('mulu', { x: 200, y: 240, s: .8, outfit: 'hoodie', arms: 'up', expr: 'happy' }) + catchDog({ x: 390, y: 340, s: .58, pose: 'sit', expr: 'happy' }) +
      caption('수영 다녀온 저녁') + B(20, 70, '캐치야, 나 왔어~', { tail: 'bl', size: 27 }),
      home() + person('mulu', { x: 200, y: 240, s: .8, outfit: 'hoodie', arms: 'down', expr: 'normal' }) + catchDog({ x: 360, y: 340, s: .62, pose: 'sit', expr: 'normal' }) +
      sfx(370, 170, '킁킁…', { size: 46, rot: 8 }),
      home() + catchDog({ x: 245, y: 300, s: .9, pose: 'sit', expr: 'shock' }) + sfx(245, 120, '에취!', { size: 70, rot: -8 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'face', expr: 'shock' }) + stink(330, 140) +
      B(40, 50, '나한테서\n수영장 냄새 나?!', { tail: 'bl', size: 28 }),
      home() + momP({ x: 245, y: 240, s: .86, outfit: 'apron', arms: 'point', expr: 'worried' }) +
      B(20, 40, '물로만 대충 헹구고\n나왔지?', { tail: 'bl', size: 27 }),
      showerRoom() + person('mulu', { x: 245, y: 240, s: .8, outfit: 'swim', cap: false, arms: 'hold', expr: 'smile' }) + G(L.bubbles([[150, 200, 12], [340, 190, 10], [360, 230, 7]])) +
      caption('다음 날, 비누로 꼼꼼히') + sfx(245, 470, '뽀득뽀득', { size: 44, rot: -4, color: '#3F8FB8' }),
      home() + person('mulu', { x: 200, y: 240, s: .8, outfit: 'hoodie', arms: 'hold', expr: 'happy' }) + catchDog({ x: 370, y: 340, s: .6, pose: 'sit', expr: 'happy' }) + heart(290, 250, 1.2) +
      B(300, 60, '멍!', { tail: 'bl', size: 30 }),
      tipPanel(swimHead('mulu', 245, 190, .56, { gog: 'eyes', expr: 'happy' }) + waterFront(230, .85, 330),
        '물루 TIP · 수영장 냄새 지우기', '수영 후엔 물로만 헹구지 말고 비누로 씻어요.\n머리는 샴푸로, 몸은 꼼꼼히 거품 내서!\n씻은 뒤 보습제를 바르면 피부도 덜 당겨요.'),
    ] },

  // ════ EP.178 탈수기는 짧게
  { ep: '178', title: '탈수기는 짧게', teaser: '오래 돌리면 바싹 마를 줄',
    cover: { char: swimmer({ expr: 'worried', arms: 'down', gog: 'eyes' }) },
    titleArt: swimsuit(420, 880, 2.6, true) + sfx(760, 860, '윙윙?', { size: 70, rot: 10 }),
    panels: [
      spinRoom() + person('mulu', { x: 160, y: 240, s: .78, outfit: 'casual', arms: 'hold', expr: 'determined' }) + swimsuit(160, 340, .5, true) +
      caption('수영 끝, 탈의실') + B(40, 60, '오래 돌리면\n바싹 마르겠지?', { tail: 'bl', size: 27 }),
      spinRoom() + sfx(245, 160, '윙— 윙— 윙—', { size: 54, rot: -4 }) + person('mulu', { x: 140, y: 250, s: .72, outfit: 'casual', arms: 'hips', expr: 'proud' }),
      spinRoom() + person('yoonseul', { x: 160, y: 240, s: .78, outfit: 'trend', arms: 'spread', expr: 'shock' }) +
      B(20, 40, '스톱! 수영복\n늘어나~!', { tail: 'bl', size: 28 }),
      bg('#F6F0FF') + swimsuit(150, 280, 1.4) + swimsuit(340, 300, 1.6) + tag(150, 470, '짧게 ⭕') + tag(345, 470, '오래 ❌') +
      caption('오래 돌리면 늘어나요'),
      showerRoom() + person('yoonseul', { x: 245, y: 240, s: .8, outfit: 'swimT', cap: false, arms: 'hold', expr: 'wink' }) + swimsuit(245, 350, .5, true) +
      caption('윤슬식 관리') + B(20, 72, '맑은 물에 헹구고\n수건으로 꾹꾹!', { tail: 'bl', size: 27 }),
      home() + swimsuit(245, 200, 1) + ln('M80,130 H410', 4, '#9A93A8') + sparkle(390, 160, 12) +
      caption('그늘에서 말리기') + B(60, 380, '햇볕·드라이기는 피하기!', { tail: 'none', size: 26 }),
      lockers() + person('mulu', { x: 245, y: 230, s: .82, outfit: 'casual', arms: 'up', expr: 'sparkle' }) + towelS(380, 300, .8) +
      B(40, 40, '탈수기는 짧게,\n수건은 꾹꾹!', { tail: 'bl', size: 28 }),
      tipPanel(swimsuit(160, 190, .9) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 수영복 물기 빼기', '탈수기는 오래 돌리지 말고 잠깐만!\n맑은 물에 헹군 뒤 수건으로 꾹 눌러 물기 빼기.\n그늘에서 말리면 수영복이 오래가요.'),
    ] },

  // ════ EP.179 수심 대결 (앱: 내정보 → 물루 지갑 → 💧 물루 센터 · 수심 레벨)
  { ep: '179', title: '수심 대결', teaser: '윤슬 수심이 더 깊다고?',
    cover: { char: swimmer({ expr: 'determined', arms: 'fist', gog: 'eyes' }) },
    titleArt: person('yoonseul', { x: 380, y: 800, s: 1.25, outfit: 'trend', arms: 'hips', expr: 'proud' }) + person('mulu', { x: 740, y: 800, s: 1.25, outfit: 'hoodie', arms: 'fist', expr: 'determined' }),
    panels: [
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'phone', expr: 'wink', prop: G(PROPS.phone(68, 30, .9)) }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'down', expr: 'normal' }) +
      B(10, 40, '물루 수심 몇이야?', { tail: 'bl', size: 27 }),
      cafe() + person('mulu', { x: 245, y: 250, s: .82, outfit: 'casual', arms: 'phone', expr: 'worried', prop: G(PROPS.phone(68, 30, .9)) }) +
      B(60, 40, '수심? 확인해 볼게!', { tail: 'bl', size: 28 }),
      appBg() + appPhone(145, 92, 1.0, myInfoWallet(), { tab: '내정보' }) + hands(245, 440, 1) +
      caption('내정보 → 「물루 지갑」'),
      appBg('#E3F7F3') + appPhone(145, 92, 1.0, wallet(), { plus: false, tabs: false }) + hands(245, 440, 1) +
      caption('「💧 물루 센터」로'),
      appBg('#EAF6FF') + appPhone(145, 92, 1.0, muluCenter(2), { plus: false, tabs: false }) + hands(245, 440, 1) +
      caption('내 수심 레벨은 2'),
      cafe() + person('yoonseul', { x: 150, y: 250, s: .74, outfit: 'trend', arms: 'hips', expr: 'proud' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'casual', arms: 'spread', expr: 'shock' }) +
      B(10, 40, '난 3!\n응원 많이 했거든~', { tail: 'bl', size: 26 }) + B(300, 140, '뭐?!', { tail: 'br', size: 30 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'determined' }) + waterFront(262) +
      caption('100m마다 물루가 쌓인다') + B(30, 330, '수영하고, 체크인하고,\n친구 응원도!', { tail: 'none', size: 26 }),
      tipPanel(swimHead('yoonseul', 170, 190, .5, { gog: 'eyes', expr: 'wink' }) + swimHead('mulu', 330, 190, .5, { gog: 'eyes', expr: 'determined' }) + waterFront(230, .85, 330),
        '물루 TIP · 내 수심 확인하기', '물루 앱 내정보 → 「물루 지갑」 → 「💧 물루 센터」\n물루💧는 100m마다, 체크인·출석·챌린지·응원으로\n쌓이고, 모일수록 수심이 깊어져요.'),
    ] },

  // ════ EP.180 수경 안쪽은 그대로
  { ep: '180', title: '수경 안쪽은 그대로', teaser: '엄마의 친절한 닦기',
    cover: { char: swimmer({ expr: 'cry', arms: 'up', gog: 'eyes' }) },
    titleArt: gogglesC(420, 880, 3) + momP({ x: 760, y: 800, s: 1.2, outfit: 'apron', arms: 'hold', expr: 'smile' }),
    panels: [
      home() + momP({ x: 245, y: 240, s: .86, outfit: 'apron', arms: 'hold', expr: 'smile' }) + gogglesC(245, 360, .8) +
      caption('엄마의 친절') + B(30, 72, '수경 뿌옇길래\n수건으로 싹 닦아 놨다~', { tail: 'bl', size: 25 }),
      home() + person('mulu', { x: 245, y: 240, s: .84, outfit: 'hoodie', arms: 'up', expr: 'happy' }) +
      B(100, 50, '고마워, 엄마!', { tail: 'bl', size: 30 }),
      pool(240) + swimHead('mulu', 245, 222, .66, { gog: 'eyes', expr: 'shock' }) + waterFront(262) + `<rect x="190" y="150" width="110" height="40" rx="20" fill="#fff" opacity=".7"/>` +
      caption('다음 날 수영장') + sfx(245, 430, '앞이 하얘!', { size: 52, rot: -6 }),
      poolDeck(400) + person('yoonseul', { x: 245, y: 220, s: .82, outfit: 'swimT', cap: true, capStyle: 'trend', gog: 'head', arms: 'point', expr: 'worried' }) +
      B(20, 40, '안쪽을 문지르면\n김서림 막아 주는 막이 벗겨져~', { tail: 'bl', size: 24 }),
      bg('#F1FBF9') + gogglesC(245, 260, 2.4) + caption('수경 안쪽은 손대지 않기') + sfx(245, 440, '쓱쓱 ❌', { size: 54, rot: -4 }),
      showerRoom() + person('mulu', { x: 245, y: 240, s: .8, outfit: 'swim', cap: true, gog: 'head', arms: 'hold', expr: 'smile' }) + gogglesC(245, 350, .6) +
      caption('헹구고 그늘에서 말리기'),
      home() + momP({ x: 150, y: 240, s: .78, outfit: 'apron', arms: 'face', expr: 'worried' }) + person('mulu', { x: 360, y: 250, s: .74, outfit: 'hoodie', arms: 'hold', expr: 'happy' }) +
      B(10, 40, '엄마가 망쳤네…', { tail: 'bl', size: 27 }) + B(260, 130, '마음은 최고였어!', { tail: 'br', size: 26 }),
      tipPanel(gogglesC(160, 200, 1.4) + swimHead('mulu', 340, 200, .5, { gog: 'eyes', expr: 'happy' }) + waterFront(240, .85, 330),
        '물루 TIP · 수경 오래 쓰기', '수경 안쪽은 손·수건으로 문지르지 않아요.\n맑은 물로 헹궈 그늘에서 말리고 케이스에 보관!\n김서림이 심해지면 김서림 방지제를 써 봐요.'),
    ] },
];
