"""물루 인스타그램 릴스 게시 (Instagram Graph API, Instagram 로그인 방식)

  REEL=<content/reels 아래 폴더 이름> python publish/publish_reel.py

폴더에 video.mp4(9:16, H.264/AAC) + meta.json({"caption": ..., "share_to_feed": true}) 가 있어야 한다.
게시하면 같은 폴더에 posted.json 을 남기고, 그 파일이 있으면 다시 올리지 않는다(중복 방지).
캡션에 'EP.NNN ' 표기를 넣지 않는다: 매일 캐러셀 게시(publish.py)가 그 표기로 이미 올린 편인지 판단한다.

환경변수: IG_USER_ID, IG_TOKEN, ASSET_BASE_URL(…/main/content/reels), DRY_RUN=1(확인만)
"""
import json, os, sys, time, pathlib, urllib.parse, urllib.request, datetime

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from publish import api, now_kst  # 같은 토큰·재시도 규칙 사용

ROOT = pathlib.Path(__file__).resolve().parents[1]


def wait_video(cid):
    for _ in range(60):  # 영상 처리: 최대 약 10분
        r = api("GET", cid, fields="status_code,status")
        st = r.get("status_code")
        if st == "FINISHED":
            return
        if st in ("ERROR", "EXPIRED"):
            raise RuntimeError(f"릴스 컨테이너 상태 {st}: {r.get('status')}")
        time.sleep(10)
    raise RuntimeError("릴스 컨테이너 준비 시간 초과")


def main():
    name = os.environ["REEL"].strip().strip("/")
    d = ROOT / "content" / "reels" / name
    meta = json.loads((d / "meta.json").read_text())
    done = d / "posted.json"
    if done.exists():
        print("이미 게시됨:", done.read_text())
        return 0
    url = f"{os.environ['ASSET_BASE_URL'].rstrip('/')}/{urllib.parse.quote(name)}/video.mp4"
    ig = os.environ["IG_USER_ID"]
    if os.environ.get("DRY_RUN") == "1":
        me = api("GET", "me", fields="user_id,username")
        print("토큰 확인:", me.get("username"), me.get("user_id"))
        print("게시 한도:", api("GET", f"{ig}/content_publishing_limit", fields="quota_usage,config"))
        with urllib.request.urlopen(urllib.request.Request(url, method="HEAD"), timeout=30) as r:
            print("영상 공개주소:", r.status, r.headers.get("Content-Type"), r.headers.get("Content-Length"), url)
        print("[DRY] 캡션:\n" + meta["caption"])
        return 0
    cid = api("POST", f"{ig}/media", media_type="REELS", video_url=url, caption=meta["caption"],
              share_to_feed="true" if meta.get("share_to_feed", True) else "false")["id"]
    print("컨테이너:", cid)
    wait_video(cid)
    mid = api("POST", f"{ig}/media_publish", creation_id=cid)["id"]
    link = api("GET", mid, fields="permalink").get("permalink")
    done.write_text(json.dumps({"media_id": mid, "permalink": link,
                                "at": now_kst().strftime("%Y-%m-%dT%H:%M:%S%z")}, ensure_ascii=False, indent=1))
    print("게시 완료:", mid, link)
    return 0


if __name__ == "__main__":
    sys.exit(main())
