"""수영 팁 릴스(9:16, 20초 = 3초 + 2초 x 7컷 + 끝카드 3초)를 spec.json 하나로 만든다.

  python3 tools/reels/make_reel.py content/reels/<이름>/spec.json [--redo 2] [--layers-only]

spec.json 예시는 tools/reels/spec_example.json. 결과는 spec 옆에 video.mp4, meta.json, preview.jpg.
중간 파일(그림·클립)은 work/reels/<이름>/ 에 남고, 있으면 다시 만들지 않는다(돈 드는 생성은 장면당 1번).
  --redo N       N번 장면만 그림·영상을 다시 만든다(결과가 이상할 때 1번만).
  --redo-clip N  N번 장면의 영상만 다시 만든다(그림은 그대로).
  --layers-only  글씨·끝카드·합치기만 다시 한다(무료).
컷은 8개(2026-12-30 사용자: 20초인데 컷이 적어 지루함 → 서로 다른 컷을 3개 더). 새 그림 6장 + 가까이 당긴 컷 2개.
  "from": N   N번 그림을 가까이 당겨 다시 쓴다(무료). "zoom"(기본 1.4), "focus": [x, y](기본 [0.5, 0.48], 화면 가운데로 올 지점 0~1)
  "text": "=" 앞 컷의 문구를 그대로 이어서 보여 준다(2초는 읽기 짧으므로 문구 하나를 두 컷에 걸친다)
  "move"      그림이 움직이는 방향 push|pull|left|right|up|down (없으면 컷마다 돌아가며)
  "cut"       이 컷으로 넘어올 때 전환: ffmpeg xfade 이름 또는 "cut"(바로 넘김). 없으면 자동
  "sec": 2.6  이 컷의 길이(초). 없으면 기본값. 전체가 20초가 되게 맞춘다
  "marks": [{"at": [x, y], "label": "무게 중심", "dir": "down", "color": "#E4572E"}]
              그림 위에 점·화살표·이름표를 그린다(정지 컷만, 무료). at 은 그림 속 위치 0~1, dir 은 up|down
옛 3장면(12초)·5장면(20초) spec 도 그대로 만들어진다.
비용 절약(2026-12-21 사용자: 추가 결제 없이): 영상 AI는 기본으로 1번 장면(제목 장면)만 쓰고, 나머지는 그림을
천천히 확대한 정지 클립으로 만든다. spec "video_scenes": [1,2,3] 이면 전부 영상. 한도 초과(429)면 자동으로 정지 클립.

키: 환경 변수 GEMINI_API_KEY (또는 gemini_api_key). 채팅·파일·커밋에 키를 쓰지 않는다.
모델: 그림 gemini-3.1-flash-image, 영상 gemini-omni-1.1-flash(/v1beta/interactions, duration "3s").

배치 규칙(프로필 격자 3:4 안전 영역): 1080x1920 기준 y 240~1680 안에 글씨와 핵심 그림을 둔다.
영상 AI는 상상풍선 같은 요소를 옮겨 버리므로, 위치가 중요한 글씨는 전부 PNG 레이어로 얹는다.
"""
import argparse, base64, json, math, os, pathlib, subprocess, sys, urllib.request, urllib.error

ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = pathlib.Path(__file__).resolve().parent
API = "https://generativelanguage.googleapis.com/v1beta"
IMG_MODEL = os.environ.get("REEL_IMAGE_MODEL", "gemini-3.1-flash-image")
VID_MODEL = os.environ.get("REEL_VIDEO_MODEL", "gemini-omni-1.1-flash")
STYLE = ("Semi-realistic Japanese anime illustration style, soft cel shading, delicate line art, "
         "bright clean colors, high detail, 9:16 vertical. No text, no letters, no logos, no watermark.")
CHAR = ("Kim Mooloo: a Korean woman in her late 20s, short black bob hair, warm friendly face; round "
        "thin-rimmed eyeglasses ONLY in everyday clothes away from the pool. Whenever she wears a swim cap or swim goggles "
        "(on her eyes or pushed up on the cap) she has NO eyeglasses at all; at the pool a lavender purple silicone "
        "swim cap and a teal-and-lavender one-piece swimsuit.")
FRIEND = ("Yoonseul: Mooloo's stylish friend, long brown ponytail, goggles pushed up on her head, "
          "pink-and-mint one-piece swimsuit.")
REF = HERE / "ref" / "mooloo_ref.png"


def key():
    k = os.environ.get("GEMINI_API_KEY") or os.environ.get("gemini_api_key")
    if not k:
        sys.exit("GEMINI_API_KEY 가 없습니다 (mooloo-swimdiary 클라우드 환경에서 실행)")
    return k


def post(url, body, timeout=600):
    req = urllib.request.Request(url, data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "x-goog-api-key": key()})
    try:
        return json.load(urllib.request.urlopen(req, timeout=timeout))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{url.split('/')[-1]} → {e.code} {e.read()[:600].decode()}")


def gen_image(prompt, out, refs):
    parts = [{"inline_data": {"mime_type": "image/png", "data": base64.b64encode(r.read_bytes()).decode()}} for r in refs]
    parts.append({"text": prompt})
    r = post(f"{API}/models/{IMG_MODEL}:generateContent",
             {"contents": [{"parts": parts}],
              "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "9:16"}}})
    for c in r.get("candidates", []):
        for p in c.get("content", {}).get("parts", []):
            d = p.get("inlineData") or p.get("inline_data")
            if d:
                raw = out.with_suffix(".raw")
                raw.write_bytes(base64.b64decode(d["data"]))
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-vf", "scale=1080:1920", str(out)], check=True)
                raw.unlink()
                return
    raise RuntimeError("그림이 안 왔습니다: " + json.dumps(r)[:400])


def gen_clip(img, prompt, out, seconds=3):
    body = {"model": VID_MODEL,
            "input": [{"type": "image", "mime_type": "image/png", "data": base64.b64encode(img.read_bytes()).decode()},
                      {"type": "text", "text": prompt}],
            "response_format": {"type": "video", "aspect_ratio": "9:16", "resolution": "720p", "duration": f"{seconds}s"}}
    r = post(f"{API}/interactions", body, timeout=900)

    def walk(o):
        if isinstance(o, dict):
            if o.get("type") == "video" or "video" in str(o.get("mime_type", "")):
                yield o
            for v in o.values():
                yield from walk(v)
        elif isinstance(o, list):
            for v in o:
                yield from walk(v)
    for v in walk(r):
        if v.get("data"):
            out.write_bytes(base64.b64decode(v["data"]))
            return r.get("usage", {}).get("total_output_tokens")
        if v.get("uri"):
            req = urllib.request.Request(v["uri"], headers={"x-goog-api-key": key()})
            out.write_bytes(urllib.request.urlopen(req, timeout=300).read())
            return r.get("usage", {}).get("total_output_tokens")
    raise RuntimeError("영상이 안 왔습니다: status=" + str(r.get("status")))


T = 0.3  # 컷 전환 길이(초)
MOVES = ["push", "left", "pull", "up", "right"]
CUTS = ["slideleft", "slideup", "slideright", "slidedown"]


def still_clip(img, out, seconds=3, zoom=1.0, focus=(0.5, 0.5), move="push"):
    """영상 AI 대신 그림을 천천히 움직인 클립(무료). zoom > 1 이면 focus 지점을 가까이 당겨 시작한다."""
    f = round(seconds * 30)
    fx, fy = focus
    p = f"(on/{f})"
    z = {"push": f"{zoom}+0.08*{p}", "pull": f"{zoom + 0.08}-0.08*{p}"}.get(move, f"{zoom + 0.1}")
    d = {"left": (f"(0.045-0.09*{p})", "0"), "right": (f"(0.09*{p}-0.045)", "0"),
         "up": ("0", f"(0.045-0.09*{p})"), "down": ("0", f"(0.09*{p}-0.045)")}.get(move, ("0", "0"))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(img), "-vf",
                    f"scale=3240:5760,zoompan=z='{z}':d={f}:x='iw*({fx}+{d[0]})-iw/zoom/2':y='ih*({fy}+{d[1]})-ih/zoom/2'"
                    f":s=1080x1920:fps=30,format=yuv420p",
                    "-frames:v", str(f), "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", str(out)], check=True)


def draw_marks(img, marks, out):
    """그림에 점 + 화살표 + 이름표를 그려 새 파일로 저장한다(원리 설명 컷용)."""
    from PIL import Image, ImageDraw, ImageFont
    im = Image.open(img).convert("RGB").resize((2160, 3840), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    font = ImageFont.truetype(str(ROOT / "render/node_modules/pretendard/dist/public/static/Pretendard-ExtraBold.otf"), 104)
    for m in marks:
        x, y, col = m["at"][0] * 2160, m["at"][1] * 3840, m.get("color", "#E4572E")
        s = -1 if m.get("dir") == "up" else 1
        tip, neck = y + s * 330, y + s * 240
        for w, c in ((18, "#FFFFFF"), (0, col)):  # 흰 테두리 먼저
            d.line([(x, y), (x, neck)], fill=c, width=40 + 2 * w)
            d.polygon([(x - 80 - 1.6 * w, neck - s * w), (x + 80 + 1.6 * w, neck - s * w), (x, tip + s * 1.6 * w)], fill=c)
            d.ellipse([x - 62 - w, y - 62 - w, x + 62 + w, y + 62 + w], fill=c)
        tw, cy = d.textlength(m["label"], font=font), tip + s * 120
        cx = min(max(x + m.get("dx", 0) * 2160, tw / 2 + 120), 2160 - tw / 2 - 120)
        d.rounded_rectangle([cx - tw / 2 - 56, cy - 82, cx + tw / 2 + 56, cy + 82], 82, fill=col, outline="#FFFFFF", width=12)
        d.text((cx, cy), m["label"], font=font, fill="#FFFFFF", anchor="mm")
    im.save(out)


def scene_prompt(sc):
    who = CHAR + (" " + FRIEND if sc.get("with_friend") else "")
    top = sc.get("empty_top", 35)
    return (f"Attached image is the character and STYLE reference for Kim Mooloo: keep her face, hair and "
            f"rendering style consistent. Do not copy its pose or background, and do not copy any text.\n\n"
            f"{sc['image']}\n\nCharacters: {who}\n"
            f"Composition: the top {top}% of the frame is plain background only (sky, water or wall, no objects, "
            f"reserved for a title). Keep faces and key objects between {top + 5}% and 85% of the frame height.\n{STYLE}")


def motion_prompt(sc):
    return (f"Animate this exact image, starting from this frame. {sc['motion']} Keep the same characters, outfits, "
            f"colors and framing; keep the top area empty. Semi-realistic anime illustration style with soft cel "
            f"shading. No text, no new characters, no new objects. No music, no speech.")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("--redo", type=int, default=0)
    ap.add_argument("--redo-clip", type=int, default=0)
    ap.add_argument("--layers-only", action="store_true")
    ap.add_argument("--redo-music", action="store_true", help="배경 음악을 새로 만든다")
    a = ap.parse_args()
    spec_path = pathlib.Path(a.spec).resolve()
    spec = json.loads(spec_path.read_text())
    out_dir = spec_path.parent
    work = ROOT / "work" / "reels" / out_dir.name
    work.mkdir(parents=True, exist_ok=True)
    scenes = spec["scenes"]
    # 컷 길이: 1번 3초(영상 AI 길이), 8컷이면 나머지 2초씩 → 끝카드 3초까지 20초
    secs = {8: [3.0] + [2.0] * 7, 5: [3.0] + [3.5] * 4, 3: [3.0] * 3}.get(len(scenes))
    assert secs, "컷은 8개(20초). 옛 형식은 5개(20초)·3개(12초)"
    secs = [float(sc.get("sec", d)) for sc, d in zip(scenes, secs)]
    for i, sc in enumerate(scenes, 1):
        if sc.get("from"):
            assert 1 <= sc["from"] < i and not scenes[sc["from"] - 1].get("from"), f"장면 {i}: from 은 앞쪽의 새 그림 장면 번호"
    log = []
    # 영상 AI를 쓸 장면(비용 절약): spec "video_scenes" 또는 환경 변수 REEL_VIDEO_SCENES="1" (기본: 1번 장면만)
    vs = os.environ.get("REEL_VIDEO_SCENES") or ",".join(map(str, spec.get("video_scenes", [1])))
    video_scenes = {int(x) for x in vs.split(",") if x.strip()}
    for i, sc in enumerate(scenes, 1):
        src = sc.get("from")
        img, clip = work / f"s{src or i}.png", work / f"c{i}.mp4"
        if src and a.redo == src:  # 원본 그림이 바뀌면 가까이 당긴 장면도 다시
            clip.unlink(missing_ok=True)
        if a.redo == i and src:
            sys.exit(f"장면 {i}는 {src}번 그림을 다시 쓰는 장면입니다. --redo {src} 또는 --redo-clip {i}")
        if a.redo == i:
            img.unlink(missing_ok=True); clip.unlink(missing_ok=True)
        if a.redo_clip == i:
            clip.unlink(missing_ok=True)
        if a.layers_only:
            continue
        if not img.exists():
            print(f"장면 {i} 그림 생성…", flush=True)
            gen_image(scene_prompt(sc), img, [REF])
        if not clip.exists():
            if sc.get("marks"):
                assert src or i not in video_scenes, f"장면 {i}: marks 는 정지 컷에만 쓴다"
                marked = work / f"m{i}.png"
                draw_marks(img, sc["marks"], marked)
                img = marked
            if src:
                still_clip(img, clip, secs[i - 1] + T, sc.get("zoom", 1.4), sc.get("focus", [0.5, 0.48]), sc.get("move", "push"))
                log.append({"scene": i, "video": f"close-up of {src}"})
                continue
            if i not in video_scenes:
                still_clip(img, clip, secs[i - 1] + T, move=sc.get("move", MOVES[i % len(MOVES)]))
                log.append({"scene": i, "video": "still"})
                continue
            print(f"장면 {i} 영상 생성…", flush=True)
            try:
                tok = gen_clip(img, motion_prompt(sc), clip, math.ceil(secs[i - 1]))
                log.append({"scene": i, "video_tokens": tok})
            except RuntimeError as e:
                if "429" not in str(e) and "RESOURCE_EXHAUSTED" not in str(e) and "quota" not in str(e).lower():
                    raise
                print(f"  ! 영상 한도 초과 → 장면 {i}는 정지 그림 확대로 대신: {str(e)[:160]}")
                still_clip(img, clip, secs[i - 1] + T, move=sc.get("move", MOVES[i % len(MOVES)]))
                log.append({"scene": i, "video": "still (quota)"})
    # 글씨 레이어 + 끝카드
    layers = {"title": spec["title"], "subtitle": spec.get("subtitle", ""), "title_light": spec.get("title_light", False),
              "captions": ["" if sc.get("text") == "=" else sc.get("text", "") for sc in scenes], "out": str(work)}
    (work / "layers.json").write_text(json.dumps(layers, ensure_ascii=False))
    subprocess.run(["node", str(HERE / "tip_layers.js"), str(work / "layers.json")], check=True, cwd=ROOT)
    # 합치기
    n, total = len(scenes), sum(secs) + 3
    starts = [sum(secs[:i]) for i in range(n + 1)]  # 각 컷과 끝카드의 시작 시각
    norm = lambda d: ("scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p,"
                      f"tpad=stop_mode=clone:stop_duration=1,trim=duration={d},setpts=PTS-STARTPTS,settb=1/30")
    ins, fc = [], []
    for i in range(1, n + 1):
        ins += ["-i", str(work / f"c{i}.mp4")]
    ins += ["-i", str(work / "end.mp4")]
    for i in range(n + 1):
        fc.append(f"[{i}:v]{norm((secs + [3])[i] + (T if i < n else 0))}[a{i}]")
    # 문구: 전환 효과에 같이 밀리지 않게, 이어 붙인 화면 위에 따로 얹는다. "=" 이면 앞 문구가 이어진다.
    groups = []
    for i, sc in enumerate(scenes):
        if i and sc.get("text") == "=":
            groups[-1][1] = starts[i + 1]
        else:
            groups.append([starts[i], starts[i + 1], i + 1])
    prev = "a0"
    for i in range(1, n + 1):
        sc = scenes[i] if i < n else {}
        auto = "cut" if sc.get("from") == i else "slideup" if i == n else CUTS[i % len(CUTS)]
        kind = sc.get("cut", auto)
        kind, d = ("fade", 1 / 30) if kind == "cut" else (kind, T)
        fc.append(f"[{prev}][a{i}]xfade=transition={kind}:duration={d:.4f}:offset={starts[i]}[x{i}]")
        prev = f"x{i}"
    for k, (t0, t1, idx) in enumerate(groups):
        ins += ["-loop", "1", "-framerate", "30", "-t", f"{t1 - t0}", "-i", str(work / f"t{idx}.png")]
        fade = "" if k == 0 else ",fade=in:st=0:d=0.25:alpha=1"
        fc.append(f"[{n + 1 + k}:v]format=rgba{fade},setpts=PTS+{t0}/TB[t{k}];"
                  f"[{prev}][t{k}]overlay=0:0:eof_action=pass:enable='between(t,{t0},{t1 - 0.02})'[o{k}]")
        prev = f"o{k}"
    ins += ["-f", "lavfi", "-t", str(total), "-i", "anullsrc=r=44100:cl=stereo"]
    video = out_dir / "video.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", ";".join(fc), "-map", f"[{prev}]", "-map", f"{n + 1 + len(groups)}:a",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac",
                    "-t", str(total), "-movflags", "+faststart", str(video)], check=True)
    # 미리보기: 각 구간 가운데 프레임 + 3:4 격자 선
    shots = []
    for k, t in enumerate([sum(secs[:i]) + d / 2 for i, d in enumerate(secs + [3])]):
        p = work / f"p{k}.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", str(video), "-frames:v", "1", "-vf",
                        "drawbox=y=240:w=iw:h=1440:color=red@0.8:t=5,scale=216:-1", str(p)], check=True)
        shots += ["-i", str(p)]
    subprocess.run(["ffmpeg", "-v", "error", "-y"] + shots + ["-filter_complex", f"hstack={n + 1}", str(out_dir / "preview.jpg")], check=True)
    meta = {"name": out_dir.name, "caption": spec["caption"], "share_to_feed": False, "approved": False}
    if spec.get("publish_on"):
        meta["publish_on"] = spec["publish_on"]
    (out_dir / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
    # 배경 음악(Lyria로 만든 곡을 영상에 넣음; spec "music" 으로 분위기 지정, music.mp3 는 다시 쓰임)
    sys.path.insert(0, str(HERE))
    import add_music
    add_music.apply(spec_path, redo=a.redo_music)
    print("ok", video, log)


if __name__ == "__main__":
    main()
