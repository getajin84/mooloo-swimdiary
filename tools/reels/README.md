# 수영일기 → 인스타 릴스 (9:16, 약 16초)

그림일기 에피소드 한 편을 짧은 릴스로 만든다. 그림체를 지키려고 **AI 영상은 두 장면만** 쓰고, 나머지는 원본 컷을 그대로 천천히 확대해 보여 준다.

| 구간 | 내용 | 만드는 곳 |
|---|---|---|
| 0–4초 | 표지(물 위 물루) 움직임 + 제목·한 줄 글씨 | 영상 AI (`start_cover.png`에서 시작) |
| 4–10초 | 정지 컷 4장, 1.5초씩 천천히 확대 | 원본 그대로 |
| 10–14초 | 주인공 컷 움직임 | 영상 AI (`start_hero.png`에서 시작) |
| 14–16초 | 마지막 카드(로고·앱 안내) | `overlay.js` |

소리는 무음 트랙만 넣는다. 음악은 인스타 앱에서 고른다(인스타 음악을 쓰면 노출에 유리).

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
