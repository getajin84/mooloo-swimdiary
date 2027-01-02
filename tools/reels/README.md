# 수영일기 → 인스타 릴스 (9:16, 약 16초)

그림일기 에피소드 한 편을 짧은 릴스로 만든다. 그림체를 지키려고 **AI 영상은 두 장면만** 쓰고, 나머지는 원본 컷을 그대로 천천히 확대해 보여 준다.

| 구간 | 내용 | 만드는 곳 |
|---|---|---|
| 0–4초 | 표지(물 위 물루) 움직임 + 제목·한 줄 글씨 | 영상 AI (`start_cover.png`에서 시작) |
| 4–10초 | 정지 컷 4장, 1.5초씩 천천히 확대 | 원본 그대로 |
| 10–14초 | 주인공 컷 움직임 | 영상 AI (`start_hero.png`에서 시작) |
| 14–16초 | 마지막 카드(로고·앱 안내) | `overlay.js` |

소리: make_reel.py 가 끝에 `add_music.py` 를 불러 Gemini Lyria(lyria-3-clip-preview)로 만든 배경 음악을 영상에 넣는다(spec "music" 으로 분위기, 곡은 같은 폴더 music.mp3 로 다시 쓰임, `--redo-music` 이면 새 곡). 이미 올린 릴스엔 앱에서 음악을 넣을 수 없고, 인스타 Audio API는 Facebook 로그인 토큰 전용이라 지금 토큰으론 못 쓴다(2026-12-23 확인).

## 순서

```bash
cd render && npm i && cd ..                       # 글꼴(최초 1회)
python3 tools/reels/frames.py 185 work/ep185 --hero 9 --panels 3,5,6,7
node tools/reels/overlay.js 185 "산타 물루의 선물" "수영 친구 선물, 뭐 주지?" work/ep185
# ↓ 영상 AI로 clip_cover.mp4, clip_hero.mp4 를 만들어 work/ep185 에 넣는다 (아래)
python3 tools/reels/assemble.py work/ep185 work/ep185/reel_ep185.mp4
```

클립이 없으면 assemble.py는 시작 그림을 정지 화면으로 써서 미리보기를 만든다.

## 영상 AI 단계 (Gemini API)

- 키는 환경 변수 `GEMINI_API_KEY`에서만 읽는다. 채팅·파일·커밋에 키를 쓰지 않는다.
- 2026-10-22에 Gemini API의 Veo 3.1 **preview** 모델(`veo-3.1-*-generate-preview`)은 종료됐다. 먼저 `GET https://generativelanguage.googleapis.com/v1beta/models` 로 키에서 쓸 수 있는 모델을 확인한다.
  - Veo 3.1 정식 모델이 목록에 있으면 그것(`:predictLongRunning`, `aspectRatio: "9:16"`, `durationSeconds: 6`, `resolution: "720p"`, 시작 이미지 `image.bytesBase64Encoded`)을 쓴다. Lite → Fast 순으로 싼 것부터.
  - 없으면 `gemini-omni-1.1-flash` 를 `POST /v1beta/interactions` 로 쓴다: `input` = [이미지(base64 PNG), 프롬프트 텍스트], `generation_config.video_config.task = "image_to_video"`, `response_format = {type: "video", aspect_ratio: "9:16", resolution: "720p"}`. 결과는 응답 `steps` 중 `model_output` 의 video 데이터(base64) 또는 `delivery: "uri"` 로 받은 파일.
- 생성은 장면당 1번, 실패했을 때만 1번 더. 유료라서 시험 삼아 여러 번 돌리지 않는다.

### 프롬프트 (EP.185 기준, 다른 편은 인물·동작만 바꿔 쓴다)

**clip_cover** (start_cover.png)
```
<FIRST_FRAME> Gentle animation of this exact hand-drawn pastel colored-pencil illustration, top-down view of a swimming pool. The cartoon girl in a purple swim cap floats in place, smiles and slowly waves her raised hand; soft circular ripples spread around her and light shimmers on the pool tiles. Keep the flat 2D colored-pencil texture, the same character design, colors and framing. Static camera. No new objects, no text, no realism. Soft water sounds only, no music, no speech.
```

**clip_hero** (start_hero.png)
```
<FIRST_FRAME> Animate this exact hand-drawn pastel colored-pencil comic panel like simple 2D cel animation. The girl on the left with a ponytail and goggles on her head waves happily and tilts her head; the girl on the right holding a gift box sways and smiles shyly; the pink heart between them gently pulses and floats up a little. Keep the speech bubble and its Korean text exactly unchanged. Keep the flat colored-pencil texture, same colors and framing, plain cream background, static camera. No new characters, no new text. Light cheerful chime, no speech.
```

(Veo는 `<FIRST_FRAME>` 표시 없이 같은 문장을 쓴다.)

## 비용 감

Veo 3.1 Lite 720p 기준 $0.05/초 → 6초 2장면 약 $0.6(약 900원). Fast는 그 두 배. 성공한 생성에만 과금된다.

---

## 애니풍 버전 (2026-12-21 사용자 참조 이미지 기준) ← 지금 기본

사용자가 고른 릴스 스타일: **반실사 애니 일러스트**, 위에서 내려다본 맑은 수영장 물결·빛 반사, 보라색 수모 캐릭터, 위쪽에 굵은 고딕 큰 제목 + 흰 알약 부제. 그림일기 컷은 쓰지 않고 장면을 새로 그린다.

1. **시작 그림 생성** (Gemini 이미지 모델, 같은 키·같은 호스트). 장면당 1장, 9:16, 위 1/4은 제목 자리로 물결만 비워 둔다.
2. **움직임** (Veo 정식 또는 gemini-omni-1.1-flash, 이미지→영상, 9:16, 720p). 장면당 6~8초 1회.
3. **글씨**: `node tools/reels/overlay.js tip "수영 친구 선물,|뭐 주지?" "사이즈 걱정 없는 소품 3가지" <폴더>` → tip_title.png 를 첫 장면 위에 얹는다.
4. **엮기**: assemble.py --panels "" --clip 7 --title tip_title.png (clip_cover.mp4=scene_a, clip_hero.mp4=scene_b).

### 김물루 애니풍 설정 (모든 장면 공통 문장)
```
Kim Mooloo, a Korean woman in her late 20s, short black bob hair, round thin-rimmed glasses, warm friendly face, lavender purple silicone swim cap, clear swim goggles, teal-and-lavender one-piece athletic swimsuit. Semi-realistic Japanese anime illustration style, soft cel shading, delicate line art, clear turquoise pool water with caustic light patterns and gentle ripples, bright airy daylight, high detail, 9:16 vertical. Leave the top quarter as open water with no objects for a title. No text, no logos, no watermark.
```

### EP.185 장면
- **scene_a** (0–7초): `Top-down view: Mooloo floats on her back in the pool, looking up with a puzzled, thinking expression, one finger on her chin; a small wrapped Christmas gift box with a red ribbon floats beside her; lane rope with white and blue floats at the left edge.` → 움직임: `She blinks, tilts her head thinking, then smiles brightly as an idea comes; ripples spread, the gift box bobs gently. Static camera.`
- **scene_b** (7–14초): `Poolside, eye-level: Mooloo (swim cap, towel over shoulders) hands a small gift to her stylish friend Yoonseul (long brown ponytail, goggles pushed up on her head, pink-and-mint swimsuit); in the gift: a goggle case, a quick-dry towel and a waterproof pouch; a small decorated Christmas tree by the pool.` → 움직임: `Yoonseul opens the gift, gasps happily and hugs the waterproof pouch; Mooloo laughs. Gentle camera push-in.`

---

## 팁 릴스 자동 제작 (2026-12-21~, 하루 1개) ← 지금 기본

20초 = 컷 8개(1번 3초 + 2~8번 2초씩) + 끝카드 3초(2026-12-30 사용자 결정). 새 그림 6장, 나머지 2컷은 `"from"` 으로 앞 그림을 가까이 당겨 쓴다(무료). 문구는 `"text": "="` 로 두 컷에 걸친다. 옛 3장면(12초)·5장면 spec 도 만들어진다. 매일 지시서: `agent/REELS_DAILY_PROMPT.md` (15:47 제작 → 17:00까지 확인 요청 → 다음 날 07:00 게시). 영상 AI는 1번 장면만(비용 절약).

```bash
cd render && npm i && cd ..
python3 tools/reels/make_reel.py content/reels/<폴더>/spec.json    # 예시: tools/reels/spec_example.json
```

- 그림: gemini-3.1-flash-image (캐릭터 참조 `tools/reels/ref/mooloo_ref.png`), 영상: gemini-omni-1.1-flash `/v1beta/interactions`, `response_format.duration: "3s"`.
- 글씨·끝카드: `tools/reels/tip_layers.js` (프로필 3:4 격자 안전 영역 y 240~1680 안).
- 게시: 07:00 KST에 `publish-reel.yml`(reel=auto) → `publish_on` 이 된 릴스 1개를 릴스 탭에만.
