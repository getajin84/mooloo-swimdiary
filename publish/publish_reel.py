"""물루 인스타그램 릴스 게시 (Instagram Graph API, Instagram 로그인 방식)

  REEL=<content/reels 아래 폴더 이름> python publish/publish_reel.py
  REEL=auto python publish/publish_reel.py   # 매일 예약 실행: publish_on 이 오늘(KST) 이전이고 meta.json "approved": true 인 미게시 릴스 중
                                            # 가장 이른 것 1개. 오늘 이미 하나 올렸으면 아무것도 안 함.
                                            # 2026-12-21 사용자 결정: 릴스는 사용자가 채팅에서 확인·승인한 것만 게시.

폴더에 video.mp4(9:16, H.264/AAC) + meta.json({"caption": ...}) 가 있어야 한다.
릴스는 기본으로 릴스 탭에만 올린다(share_to_feed=false). 프로필 격자는 매일 3편 1줄 캐러셀이 수영장
그리드로 이어지도록 짜여 있어서, 릴스가 낱개로 끼면 아래 줄이 전부 한 칸씩 밀린다(2026-12-21 결정).
격자에도 올려야 할 때만 meta.json에 "share_to_feed": true 를 적고, 그때는 3개를 한 줄로 맞춘다.
게시하면 같은 폴더에 posted.json 을 남기고, 그 파일이 있으면 다시 올리지 않는다(중복 방지).
캡션에 'EP.NNN ' 표기를 넣지 않는다: 매일 캐러셀 게시(publish.py)가 그 표기로 이미 올린 편인지 판단한다.

환경변수: IG_USER_ID, IG_TOKEN, ASSET_BASE_URL(…/main/content/reels), DRY_RUN=1(확인만)
          REPLACE_MEDIA_ID(선택): 새 릴스를 올리기 전에 지울 기존 게시물 ID (수정본으로 바꿀 때)
"""
import json, os, sys, time, pathlib, urllib.parse, urllib.request, datetime

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from publish import api, now_kst, GRAPH, VER  # 같은 토큰·재시도 규칙 사용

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


def delete_media(mid):
    """기존 게시물 삭제. 실패해도 게시는 이어 간다(결과만 출력)."""
    url = f"{GRAPH}/{VER}/{mid}?" + urllib.parse.urlencode({"access_token": os.environ["IG_TOKEN"]})
    try:
        with urllib.request.urlopen(urllib.request.Request(url, method="DELETE"), timeout=60) as r:
            print("기존 게시물 삭제:", mid, r.read().decode()[:200])
            return True
    except urllib.error.HTTPError as e:
        print("기존 게시물 삭제 실패:", mid, e.code, e.read().decode()[:300])
        return False


def pick_auto():
    """하루 1개: publish_on <= 오늘(KST)인 미게시 릴스 중 가장 이른 것. 오늘 이미 올렸으면 None."""
    today = now_kst().strftime("%Y-%m-%d")
    todo = []
    for d in sorted((ROOT / "content" / "reels").iterdir()):
        m, posted = d / "meta.json", d / "posted.json"
        if not m.exists():
            continue
        if posted.exists():
            if json.loads(posted.read_text()).get("at", "").startswith(today):
                print(f"오늘({today}) 릴스는 이미 게시됨:", d.name)
                return None
            continue
        mm = json.loads(m.read_text())
        on = mm.get("publish_on")
        if on and on <= today and not mm.get("approved"):
            print(f"  {d.name}: 사용자 확인 전(approved 없음) → 건너뜀")
            continue
        if on and on <= today:
            todo.append((on, d.name))
    if not todo:
        print(f"오늘({today}) 올릴 릴스가 없습니다.")
        return None
    return sorted(todo)[0][1]


def main():
    name = os.environ["REEL"].strip().strip("/")
    if name in ("", "auto"):
        name = pick_auto()
        if not name:
            return 0
        print("오늘의 릴스:", name)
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
        print("[DRY] 프로필 격자 공유:", "켬" if meta.get("share_to_feed", False) else "끔(릴스 탭만)")
        recent = api("GET", f"{ig}/media", fields="id,media_type,media_product_type,permalink,timestamp", limit="12")
        print("최근 게시물(중복 확인용):")
        for m in recent.get("data", []):
            print("  ", m.get("timestamp"), m.get("media_product_type"), m.get("permalink"))
        print("[DRY] 캡션:\n" + meta["caption"])
        return 0
    old = os.environ.get("REPLACE_MEDIA_ID", "").strip()
    deleted = delete_media(old) if old else None
    cid = api("POST", f"{ig}/media", media_type="REELS", video_url=url, caption=meta["caption"],
              share_to_feed="true" if meta.get("share_to_feed", False) else "false")["id"]
    print("컨테이너:", cid)
    wait_video(cid)
    mid = api("POST", f"{ig}/media_publish", creation_id=cid)["id"]
    link = api("GET", mid, fields="permalink").get("permalink")
    done.write_text(json.dumps({"media_id": mid, "permalink": link,
                                "at": now_kst().strftime("%Y-%m-%dT%H:%M:%S%z"),
                                "replaced": old or None, "replaced_deleted": deleted}, ensure_ascii=False, indent=1))
    print("게시 완료:", mid, link)
    return 0


if __name__ == "__main__":
    sys.exit(main())
