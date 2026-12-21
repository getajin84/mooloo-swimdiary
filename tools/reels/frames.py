"""수영일기 에피소드 이미지(1080x1350)로 9:16 릴스 재료를 만든다.

  python tools/reels/frames.py <EP번호> <출력폴더> [--cover-x 0.5] [--hero 9] [--panels 3,5,6,7]

출력
  start_cover.png  표지(물 위 탑뷰)를 9:16로 자른 첫 프레임 (영상 AI 입력용)
  start_hero.png   주인공 컷을 크림색 9:16 화면에 올린 첫 프레임 (영상 AI 입력용)
  panel_N.png      정지 컷들 (그림 테두리 안쪽만, 크림색 9:16 화면)
"""
import argparse
import os

import numpy as np
from PIL import Image

W, H = 1080, 1920
CREAM = (254, 247, 237)
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def frame_box(im):
    """컷 테두리(진한 연필선)의 바깥 상자를 찾는다. 못 찾으면 기본값."""
    a = np.asarray(im.convert('L'))
    h, w = a.shape
    col, row = a[:, w // 2], a[h // 2]
    ys = [y for y in range(h) if col[y] < 160]
    xs = [x for x in range(w) if row[x] < 160]
    if not ys or not xs:
        return (46, 60, 1034, 1146)
    top = ys[0]
    bottom = max(y for y in ys if y < h - 150)  # 아래 꼬리말(EP 제목·로고) 제외
    return (xs[0], top, xs[-1] + 1, bottom + 1)


def on_cream(panel, y_center=0.47, width=1000):
    s = width / panel.width
    p = panel.resize((width, round(panel.height * s)), Image.LANCZOS)
    canvas = Image.new('RGB', (W, H), CREAM)
    canvas.paste(p, ((W - p.width) // 2, round(H * y_center - p.height / 2)))
    return canvas


def cover_crop(im, cx=0.5, foot=110):
    """표지 아래쪽 'EP.번호 제목' 글씨(foot px)는 빼고 9:16로 자른다."""
    ch = im.height - foot
    cw = round(ch * 9 / 16)
    x0 = min(max(round(im.width * cx - cw / 2), 0), im.width - cw)
    return im.crop((x0, 0, x0 + cw, ch)).resize((W, H), Image.LANCZOS)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ep')
    ap.add_argument('out')
    ap.add_argument('--cover-x', type=float, default=0.5)
    ap.add_argument('--hero', type=int, default=9)
    ap.add_argument('--panels', default='3,5,6,7')
    a = ap.parse_args()

    src = os.path.join(ROOT, 'content', 'queue', f'EP{int(a.ep):03d}')
    os.makedirs(a.out, exist_ok=True)
    load = lambda n: Image.open(os.path.join(src, f'{n}.jpg')).convert('RGB')

    cover_crop(load(1), a.cover_x).save(os.path.join(a.out, 'start_cover.png'))
    hero = load(a.hero)
    on_cream(hero.crop(frame_box(hero))).save(os.path.join(a.out, 'start_hero.png'))
    for n in [int(x) for x in a.panels.split(',') if x]:
        im = load(n)
        on_cream(im.crop(frame_box(im))).save(os.path.join(a.out, f'panel_{n}.png'))
    print('ok', a.out)


if __name__ == '__main__':
    main()
