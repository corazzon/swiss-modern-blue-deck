# 예시 덱 — 오토인코더 표현 학습 리뷰 (9슬라이드)

README 상단 미리보기([`../assets/preview-3x3.png`](../assets/preview-3x3.png))를 만든 예시 덱의 소스입니다.
표지·목차·섹션 간지·카드 그리드·수식·비교표·통계+막대·타임라인·참고문헌 등 주요 슬라이드 유형을 한 번에 보여 줍니다.

## 구성

| 파일 | 내용 |
|------|------|
| `build.js` | 9슬라이드 pptxgenjs 빌드 스크립트(헬퍼 + 슬라이드 블록 + 발표 대본) |
| `make_icons.py` | 카드용 코발트 블루 모노라인 플랫 아이콘(PNG) 생성 |

## 재현

```bash
cd examples
python3 make_icons.py          # icons/*.png 생성 (cairosvg 필요)
npm install pptxgenjs
node build.js                  # deck.pptx 생성
```

미리보기(3×3) 이미지까지 다시 만들려면:

```bash
soffice --headless --convert-to pdf deck.pptx       # LibreOffice
pdftoppm -png -r 150 deck.pdf slide                 # poppler → slide-1..9.png
```

그런 다음 9장을 3×3으로 합치면 됩니다(ImageMagick `montage` 또는 Python Pillow).

> 폰트(페이퍼로지)는 [메인 README의 폰트 절](../README.md#폰트)을 참고해 설치하세요.
> macOS의 LibreOffice는 `Paperlogy 7 Bold` 같은 굵기별 이름을 찾지 못해 대체 폰트로 그릴 수 있습니다. 실제 모양은 PowerPoint에서 확인합니다.
> `cairosvg`가 `libcairo`를 못 찾으면, 설치 위치를 `DYLD_FALLBACK_LIBRARY_PATH`(macOS/Homebrew는 `/opt/homebrew/lib`)로 지정해 실행합니다.
