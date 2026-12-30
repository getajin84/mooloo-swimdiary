#!/usr/bin/env python3
"""릴스 영상에 배경 음악 넣기 (Gemini Lyria로 만든 우리 곡).

사용법:
  python3 tools/reels/add_music.py content/reels/<폴더>/spec.json [--redo]

- spec.json 의 "music"(영어 음악 설명, 없으면 기본값)으로 곡을 만들어 같은 폴더 music.mp3 로 저장한다.
  이미 music.mp3 가 있으면 다시 만들지 않는다(--redo 면 새로 만든다).
- video.mp4 의 소리를 그 곡으로 바꾼다(영상은 그대로, 영상 길이에 맞춰 앞뒤 페이드).
- make_reel.py 가 영상을 다 만든 뒤 자동으로 부른다. 이미 만든 릴스에 음악만 넣거나 바꿀 때 따로 쓴다.

인스타 API 음악(Audio API)은 Facebook 로그인 방식 토큰만 쓸 수 있어 지금 쓰는 Instagram 로그인 토큰으로는 안 된다.
그래서 곡을 영상 파일에 미리 넣는다. 키: 환경 변수 GEMINI_API_KEY (또는 gemini_api_key). 키는 출력하지 않는다.
"""
import argparse, base64, json, os, pathlib, subprocess, sys, urllib.request, urllib.error

API = "https://generativelanguage.googleapis.com/v1beta"
MUSIC_MODEL = os.environ.get("REEL_MUSIC_MODEL", "lyria-3-clip-preview")
DEFAULT_MUSIC = ("Bright, cheerful, playful instrumental for a cute swimming tips short video: light ukulele, "
                 "pizzicato strings, soft claps, glockenspiel, bubbly water-like synth plucks, 118 BPM")


def key():
    k = os.environ.get("GEMINI_API_KEY") or os.environ.get("gemini_api_key")
    if not k:
        sys.exit("GEMINI_API_KEY 가 없습니다 (mooloo-swimdiary 클라우드 환경에서 실행)")
    return k


def gen_music(prompt, out):
    body = {"contents": [{"parts": [{"text": prompt.rstrip(". ") + ". Instrumental only, no vocals, no lyrics. "
                                     "Starts right away with the main hook (no long intro)."}]}]}
    req = urllib.request.Request(f"{API}/models/{MUSIC_MODEL}:generateContent", data=json.dumps(body).encode(),
                                 headers={"content-type": "application/json", "x-goog-api-key": key()})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"음악 생성 실패 {e.code}: {e.read().decode()[:300]}")
    for c in r.get("candidates", []):
        for p in c.get("content", {}).get("parts", []):
            d = p.get("inlineData")
            if d and d.get("mimeType", "").startswith("audio/"):
                out.write_bytes(base64.b64decode(d["data"]))
                return r.get("usageMetadata", {}).get("totalTokenCount")
    raise RuntimeError("음악 응답에 소리가 없습니다: " + json.dumps(r)[:300])


def apply(spec_path, redo=False, volume=0.8):
    spec_path = pathlib.Path(spec_path).resolve()
    spec = json.loads(spec_path.read_text())
    d = spec_path.parent
    music, video = d / "music.mp3", d / "video.mp4"
    if redo or not music.exists():
        print("배경 음악 생성…", flush=True)
        gen_music(spec.get("music") or DEFAULT_MUSIC, music)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                str(video)], capture_output=True, text=True, check=True).stdout.strip())
    tmp = d / "video.tmp.mp4"
    af = (f"atrim=0:{dur:.2f},asetpts=PTS-STARTPTS,volume={volume},afade=t=in:st=0:d=0.3,"
          f"afade=t=out:st={max(dur - 1.5, 0):.2f}:d=1.5")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-i", str(music), "-filter_complex",
                    f"[1:a]{af}[a]", "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-ar", "44100", "-t", f"{dur:.2f}", "-movflags", "+faststart", str(tmp)], check=True)
    tmp.replace(video)
    meta_p = d / "meta.json"
    if meta_p.exists():
        meta = json.loads(meta_p.read_text())
        meta["music"] = "AI 생성 배경음악(Gemini Lyria), 영상에 포함"
        meta_p.write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    print("음악 넣음", video)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("--redo", action="store_true", help="곡을 새로 만든다")
    a = ap.parse_args()
    apply(a.spec, a.redo)
