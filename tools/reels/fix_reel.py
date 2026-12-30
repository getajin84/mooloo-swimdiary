"""✕→✓ 자세 교정 릴스(20초)를 합친다. 그림과 영상은 미리 만들어 둔다.

  python3 tools/reels/fix_reel.py content/reels/<이름>/spec.json [--no-music]

spec 예시: content/reels/ep113_legs_sink/spec.json ("format": "fix").
재료: 같은 폴더 art/ (그림과 3초 영상). AI 생성 없이 몇 번이든 다시 합칠 수 있다(음악은 첫 1회만 생성).
"""
import json, pathlib, shutil, subprocess, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
sp = pathlib.Path(sys.argv[1]).resolve(); S = json.loads(sp.read_text()); D = sp.parent
W = ROOT / "work" / "reels" / D.name; W.mkdir(parents=True, exist_ok=True)
for f in (D / "art").iterdir():
    shutil.copy(f, W / f.name)
subprocess.run(["node", str(HERE / "fix_layers.js"), str(sp), str(W)], check=True)
(W / "end.mp4").unlink(missing_ok=True)
(W / "layers.json").write_text(json.dumps({"title": "", "captions": [], "out": str(W)}))
subprocess.run(["node", str(HERE / "tip_layers.js"), str(W / "layers.json")], check=True, cwd=ROOT)
TR, n = 0.2, len(S["scenes"])  # 컷 사이 0.2초 전환
N = "fps=30,setsar=1,format=yuv420p,settb=1/30"
secs = [c["sec"] for c in S["scenes"]]
total = sum(secs) + 3
ins = []
for i in range(1, n + 1):
    ins += ["-i", str(W / f"f{i}.mp4")]
ins += ["-i", str(W / "end.mp4"), "-f", "lavfi", "-t", str(total), "-i", "anullsrc=r=44100:cl=stereo"]
fc = "".join(f"[{i}:v]{N}[v{i}];" for i in range(n + 1))
prev, at = "v0", 0
for i in range(1, n + 1):
    at += secs[i - 1]
    kind = S["scenes"][i].get("in", "slideleft") if i < n else "fade"
    fc += f"[{prev}][v{i}]xfade=transition={kind}:duration={TR}:offset={at:.3f}[x{i}];"
    prev = f"x{i}"
subprocess.run(["ffmpeg", "-v", "error", "-y"] + ins + ["-filter_complex", fc.rstrip(";"), "-map", f"[{prev}]", "-map", f"{n + 1}:a", "-c:v", "libx264", "-crf", "19",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-t", str(total), "-movflags", "+faststart", str(D / "video.mp4")], check=True)
t, sel = 0, []
for s in S["scenes"] + [{"sec": 3}]:
    sel.append(f"eq(n,{int((t + s['sec'] * .7) * 30)})"); t += s["sec"]
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(D / "video.mp4"), "-vf", f"select='{'+'.join(sel)}',drawbox=y=240:w=iw:h=1440:color=red@0.8:t=5,scale=220:-1,tile={n + 1}x1",
                "-frames:v", "1", str(D / "preview.jpg")], check=True)
meta = {"name": D.name, "caption": S["caption"], "share_to_feed": False, "approved": False}
if S.get("publish_on"):
    meta["publish_on"] = S["publish_on"]
(D / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))
if "--no-music" not in sys.argv:
    import add_music
    add_music.apply(sp)
print("ok", D / "video.mp4")
