"""릴스 재료 폴더를 하나의 9:16 MP4로 엮는다.

  python tools/reels/assemble.py <재료폴더> <출력.mp4> [--panels 3,5,6,7] [--clip 4] [--still 1.5] [--end 2]

재료폴더에 필요한 것 (frames.py, overlay.js, 영상 AI가 만든 것)
  clip_cover.mp4 / clip_hero.mp4   영상 AI 클립. 없으면 start_*.png 정지 화면으로 대신한다(미리보기용).
  panel_N.png, title.png, end.png

구성: 표지 클립(+제목 글씨) → 정지 컷들(천천히 확대) → 주인공 컷 클립 → 마지막 카드.
소리는 넣지 않는다(무음 트랙만). 음악은 인스타 앱에서 고르는 편이 노출에 유리하다.
"""
import argparse
import os
import subprocess

FPS = 30


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('dir')
    ap.add_argument('out')
    ap.add_argument('--panels', default='3,5,6,7')
    ap.add_argument('--clip', type=float, default=4.0, help='클립마다 쓸 초')
    ap.add_argument('--still', type=float, default=1.5, help='정지 컷마다 초')
    ap.add_argument('--end', type=float, default=2.0)
    ap.add_argument('--title', default='title.png', help='첫 장면 글씨 레이어 (애니풍은 tip_title.png)')
    a = ap.parse_args()
    d = lambda f: os.path.join(a.dir, f)

    inputs, parts, n = [], [], 0
    norm = f'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps={FPS},setsar=1,format=yuv420p'

    def add_clip(name, start_png, overlay=None):
        nonlocal n
        if os.path.exists(d(name)):
            inputs.extend(['-t', str(a.clip), '-i', d(name)])
            chain = f'[{n}:v]{norm},trim=duration={a.clip},setpts=PTS-STARTPTS'
        else:
            print(f'! {name} 없음 → {start_png} 정지 화면으로 대신')
            inputs.extend(['-loop', '1', '-t', str(a.clip), '-i', d(start_png)])
            chain = f'[{n}:v]{norm}'
        n += 1
        if overlay:
            inputs.extend(['-loop', '1', '-t', str(a.clip), '-i', d(overlay)])
            chain = f'{chain}[b{n}];[{n}:v]format=rgba[o{n}];[b{n}][o{n}]overlay=0:0:shortest=1'
            n += 1
        parts.append(chain)

    def add_still(png, dur, zoom=True):
        nonlocal n
        frames = round(dur * FPS)
        inputs.extend(['-i', d(png)])
        if zoom:  # 2배로 키운 뒤 zoompan → 떨림 없이 천천히 확대
            chain = (f'[{n}:v]scale=2160:3840,zoompan=z=\'1+0.04*on/{frames}\':d={frames}'
                     f':x=\'iw/2-iw/zoom/2\':y=\'ih/2-ih/zoom/2\':s=1080x1920:fps={FPS},setsar=1,format=yuv420p')
        else:
            chain = f'[{n}:v]loop=loop={frames - 1}:size=1:start=0,fps={FPS},setsar=1,format=yuv420p,trim=duration={dur}'
        n += 1
        parts.append(chain)

    add_clip('clip_cover.mp4', 'start_cover.png', overlay=a.title)
    for p in [x for x in a.panels.split(',') if x]:
        add_still(f'panel_{p}.png', a.still)
    add_clip('clip_hero.mp4', 'start_hero.png')
    add_still('end.png', a.end, zoom=False)

    total = 2 * a.clip + len([x for x in a.panels.split(',') if x]) * a.still + a.end
    graph = ';'.join(f'{c}[v{i}]' for i, c in enumerate(parts))
    graph += ';' + ''.join(f'[v{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=1:a=0[v]'
    cmd = (['ffmpeg', '-y', '-loglevel', 'error'] + inputs +
           ['-f', 'lavfi', '-t', str(total), '-i', 'anullsrc=r=44100:cl=stereo',
            '-filter_complex', graph, '-map', '[v]', '-map', f'{n}:a',
            '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
            '-c:a', 'aac', '-shortest', '-movflags', '+faststart', a.out])
    subprocess.run(cmd, check=True)
    print('ok', a.out, f'{total:.1f}s')


if __name__ == '__main__':
    main()
