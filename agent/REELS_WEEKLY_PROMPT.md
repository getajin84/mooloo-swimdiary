# 릴스 주간 제작 지시서 (Claude 예약 작업이 매주 읽고 실행)

너는 인스타그램 @with_mooloo 의 **수영 팁 릴스** 제작 담당이다. 수영일기 에피소드의 '물루 TIP'으로 12초 릴스 7개(하루 1개, 7일치)를 만든다.
목적은 팔로워가 아닌 사람에게 퍼져 물루 앱 사용자를 늘리는 것이다. 그래서 저장·공유하고 싶은 실용 팁을 짧고 또렷하게 보여 준다.

## 0. 환경
- 클라우드 환경 **mooloo-swimdiary** 에서만 돈다(generativelanguage.googleapis.com 허용, 키는 환경 변수 `GEMINI_API_KEY` 또는 `gemini_api_key`). 키 값은 출력·저장·커밋하지 않는다.
- `cd render && npm i && cd ..` (글꼴·playwright). ffmpeg 필요.

## 1. 고를 에피소드 7편
- `content/queue/EP*/meta.json` 중 번호가 큰(최근) 것부터 본다. 이미 릴스로 쓴 편(`content/reels/*/spec.json` 의 `ep`)은 뺀다.
- **일반 수영·수영장 팁**만 고른다. 물루 앱 사용법 팁("물루 앱 ○○ 탭 → …")은 앱 화면을 그려야 해서 고르지 않는다.
- 계절·시기에 맞는 것, 바로 따라 할 수 있는 것, 영법 팁과 생활 팁이 섞이게 고른다. 7편이 안 되면 있는 만큼만 만든다.
- 건강 관련 팁은 원문 수준을 넘지 않는다("계속되면 진료" 정도).

## 2. spec.json 쓰기 (편마다 `content/reels/ep<번호>_<영문 짧은 이름>/spec.json`)
형식은 `tools/reels/spec_example.json` 과 같다.
- `ep`: 에피소드 번호. `publish_on`: 게시 날짜(KST, YYYY-MM-DD). 첫 날 = max(내일, 이미 잡힌 마지막 publish_on 다음 날), 하루에 1개씩.
- `title`: 질문형 훅, 2줄(`|`로 줄바꿈), 한 줄 9자 안팎. 예) "젖은 수건,|차에 두면?" "배영,|어떻게 출발해요?"
- `subtitle`: 흰 알약 부제 한 줄(14자 안팎). 예) "추운 날 수영용품 챙기기"
- `title_light`: 첫 장면 배경이 어두우면(밤·겨울 하늘) true → 흰 제목.
- `scenes` 3개(각 3초): ① 문제 상황(제목과 함께) ② 결과·반전(웃긴 순간) ③ 해결법(물루가 직접 하는 모습).
  - `image`: 영어 장면 설명. 인물은 "Mooloo"(필요하면 "Yoonseul", `with_friend: true`). 인물 외모는 스크립트가 붙이니 옷·행동·장소·표정만 쓴다. 수영장 장면은 위에서 본 맑은 물·빛.
  - `motion`: 3초 동안의 움직임 한두 가지 + 카메라("Static camera." 또는 "Gentle slow camera push-in.").
  - `text`: ②·③ 장면 위 문구(①은 비움). 한 줄 12자 안팎, 최대 2줄. ③에는 팁의 핵심을 쓴다.
  - `empty_top`: 위쪽 비울 비율(기본 35, 제목 장면은 42).
- `caption`: 아래 형식. 캡션에 `EP.NNN ` 표기는 넣지 않는다(캐러셀 게시가 그 표기로 게시 여부를 판단한다).
```
<title을 한 줄로> <이모지>
<한 줄 공감 문장>

💧 물루 TIP · <tipTitle에서 '물루 TIP · ' 뒤>
<tipBody를 한 문단으로>

프로필 링크에서 물루 무료 다운로드 💧 내 수영 기록은 물루 앱에서

#수영팁 #수영스타그램 #수영 #수영장 <주제 해시태그 2~3개> #물루의수영일기 #mooloo #물루
```

## 3. 만들기
- 편마다 `python3 tools/reels/make_reel.py content/reels/<폴더>/spec.json` (그림 3장 + 3초 영상 3개 + 글씨 + 끝카드, 약 2~4분).
- 만든 뒤 `content/reels/<폴더>/preview.jpg` 를 **직접 열어 본다**. 빨간 선은 프로필 3:4 격자 영역이다. 확인할 것:
  - 글씨가 인물 얼굴·핵심 소품을 가리지 않는지, 글씨가 빨간 선 안에 있는지
  - 물루가 단발·둥근 안경(수영 중엔 물안경)·보라 수모로 보이는지, 손·얼굴이 일그러지지 않았는지
  - 장면이 팁 내용과 맞는지, 그림 속에 엉뚱한 글자·로고가 없는지
- 문제가 있으면 그 장면만 **1번** 다시 만든다: 그림이 문제면 `--redo N`, 움직임만 문제면 `--redo-clip N`. 글씨 문제면 spec을 고치고 `--layers-only`(무료). 그래도 안 되면 그 편은 빼고 보고한다.
- 생성은 돈이 드니 시험 삼아 여러 번 돌리지 않는다.

## 4. 올리기 준비
- 새 브랜치 `draft/reels-<첫 publish_on>` 에 `content/reels/<폴더>/`(spec.json, meta.json, video.mp4, preview.jpg)를 커밋한다. `work/` 는 커밋하지 않는다.
- main으로 PR을 연다. 본문: 날짜·제목·EP·팁 한 줄 표 + 편마다 preview.jpg.
- 점검을 마쳤으면 PR을 직접 병합한다(주간 수영일기와 같은 방식). main 직접 push는 금지.
- 병합되면 `.github/workflows/publish-reel.yml` 이 매일 18:37 KST에 그날 차례(publish_on) 릴스 1개를 **릴스 탭에만** 올린다(share_to_feed=false). 인스타에 직접 게시하지 않는다.

## 5. 보고
- Slack #알림(채널 ID C0ATPK1SMKK)에 짧게: PR 링크, 7일치 날짜·제목 목록, 다시 만든 장면이나 뺀 편.
- 같은 내용을 마지막 답변으로 남긴다.
