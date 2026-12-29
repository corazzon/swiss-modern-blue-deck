---
name: "swiss-modern-blue-deck"
description: "스위스 모던(인터내셔널 타이포그래피) 스타일에 코발트 블루 액센트를 적용한 PPTX 발표 덱을 제작할 때 사용하세요. 본문은 순백 배경 + 좌측 파란 수직 바, 표지와 섹션 간지는 코발트 블루 전면(풀 블리드) 배경에 반전(흰색) 타이포그래피를 씁니다. 표지에는 연도·월 등 날짜를 표기하지 않고, 모든 제목은 명사형으로 끝맺으며, 화면 문장은 꾸밈말(AI Slop) 없이 짧고 직관적인 단어로 한국어 윤문합니다. 폰트는 페이퍼로지(Paperlogy) 한 가족만 쓰고 제목·소제목·본문·캡션 역할에 맞는 굵기를 고릅니다(표지 8 ExtraBold, 제목 7 Bold, 소제목 6 SemiBold, 캡션 5 Medium, 본문 4 Regular). 그리드 정렬, 코발트 블루 모노라인 플랫 아이콘, 논문·자료 원문으로 연결되는 클릭 가능한 하이퍼링크, 슬라이드당 약 2분 분량의 발표 대본(슬라이드 노트)이 특징입니다. 덱의 맨 마지막 장은 간지 디자인의 감사합니다 장표로 닫고, 흐름·만들 결과 같은 AI Slop 단어를 쓰지 않습니다. \"스위스 모던\", \"스위스 블루\", \"논문 리뷰 덱\", \"출처 링크 포함 슬라이드\", \"발표 대본 포함 스위스 스타일\", \"페이퍼로지 스위스 덱\", \"플랫 아이콘 슬라이드\"를 요청하면 이 스킬을 사용하세요. 논문·기술 리뷰, 리서치 요약, 기업 보고, 강의 실습 덱에 특히 적합합니다."
---


# Swiss Modern Blue Deck Builder

스위스 인터내셔널 스타일 + 코발트 블루 액센트의 PPTX 덱을 pptxgenjs로 생성하는 스킬.
논문·자료 기반 리뷰 덱에 최적화되어 있으며, 도판 인용·출처 링크·플랫 아이콘·발표 대본 컨벤션을 표준화한다.

## 사용 순서

1. **콘텐츠 리서치를 먼저 끝낸다** (웹 검색, 논문 PDF, 파일). 출력 포맷 작업은 리서치 후 시작한다.
   - 논문 도판 인용이 필요하면 arXiv PDF를 내려받아 PyMuPDF로 Figure 캡션 기반 추출
     (방법은 [references/style.md](references/style.md)의 "도판 추출" 절 참조).
2. [references/style.md](references/style.md)를 읽어 팔레트·폰트·레이아웃·링크·대본 규격을 확인한다.
   폰트는 페이퍼로지 한 가족이며, 글자의 역할에 맞는 굵기를 고른다(아래 "폰트 선택" 절).
3. [references/build-template.js](references/build-template.js)를 복사해 시작점으로 삼는다.
   헬퍼(base, kicker, slideTitle, divider, caption, framedImage, sectionCover, bodyList,
   label, formulaBox, statCallout, icon, card, iconLabel)를 재사용하고 슬라이드 블록만 교체한다.
   표지·간지는 `base(s, { inverted: true })`로 반전면이 되어 있다(아래 "반전면" 절과 동일).
4. **플랫 아이콘을 생성해 카드·라벨에 적용한다** (아래 "플랫 아이콘" 절의 스크립트로 icons/*.png 생성).
   아이콘은 장식이 아니라 항목의 의미를 요약하는 용도로만 쓴다.
5. **모든 슬라이드에 `slide.addNotes()`로 약 2분(한국어 6~8문장, 합니다체) 발표 대본**을 넣는다.
   리서치한 원문 수치·사실을 근거로 서술하고, 화면에 없는 맥락(왜 중요한지, 트레이드오프)을 보충한다.
6. 인용 자료가 있으면 **출처와 URL을 캡션에 그대로 기입**하고 하이퍼링크를 건다. 참고문헌 장표의
   모든 항목에 링크를 달고, **덱의 맨 마지막 장은 간지 디자인의 "감사합니다" 장표**로 닫는다
   (참고문헌은 그 바로 앞 장. 아래 "마무리 장표" 절).
7. QA: `validate.py` → PDF 변환 → 이미지화 → 시각 검수. 캡션-본문 겹침과 오버플로우를 고치고
   1회 수정 후 멈춘다. (QA 환경에 페이퍼로지가 없거나 LibreOffice가 굵기별 패밀리명을 찾지 못하면
   대체 폰트로 그려진다. 이때는 폰트 모양을 무시하고 배치·겹침만 본다. 제목 박스는 폭 여유 ~10%를 둔다.)
   `validate.py`는 이 스킬에 번들되어 있지 않다 — 내장 `pptx` 스킬의
   `scripts/office/validate.py`를 쓴다. 그 스킬이 없는 환경이면 이 단계는 건너뛰고
   PDF 변환·이미지화로만 검수한다.
   **QA 시 모든 제목이 명사형으로 끝나는지 함께 점검한다**(아래 "제목 명사형 종결" 절).
   **제목에 개수 표현(`N가지`·`N단계`·`세 가지` 등)이 남았는지 함께 점검한다**(아래 "제목 숫자 표현 금지" 절).
   **화면 문장의 꾸밈말·추상어·권유형 어미도 함께 점검한다**(아래 "한국어 문장 윤문" 절의 윤문 QA).
   **페이퍼로지 외 폰트와 `bold` 지정이 남았는지 함께 점검한다**(아래 "폰트 선택" 절의 폰트 QA).
8. 최종본을 사용자 폴더에 저장하고 파일 경로를 알려 준다. 파일 공유·첨부 도구가 있는 환경이면 그 도구로 전달한다.
   Node.js를 실행할 수 없는 환경이면 완성된 `build.js`와 실행 명령(`npm install pptxgenjs && node build.js`)을 전달한다.

## 제목 명사형 종결 (필수)

**모든 제목은 명사(또는 명사형 어미)로 끝맺는다.** 서술형·종결어미·의문형으로 끝내지 않는다.
대상: 타이틀 슬라이드 대제목·부제, 목차 항목, 섹션 간지 제목, 본문 슬라이드 제목, 소제목(label),
카드 제목. (킥커·요약문·불릿 본문·캡션·발표 대본은 대상이 아니다.)

허용 종결형:

- 순수 명사·명사구: `병렬 워크트리 구조`, `모바일 컴패니언`, `도입 효과 요약`
- 한자어 명사 종결: `~ 구조 / 모델 / 방식 / 전략 / 과정 / 순서 / 체계 / 이점 / 효과 / 원리 / 비교 / 정리 / 요약 / 개요 / 사례 / 조건 / 범위 / 한계`
- 명사형 어미 `-기 / -음 / -함 / -화`: `에이전트 전환하기`(가급적 지양), `자동화`, `병렬화`

금지 종결형과 교정 예:

| 나쁨 | 좋음 |
|------|------|
| 에이전트를 병렬로 실행한다 | 에이전트 병렬 실행 구조 |
| 왜 워크트리인가? | 워크트리를 쓰는 이유 |
| 모바일에서 에이전트를 제어해 보자 | 모바일 기반 에이전트 제어 |
| 리뷰가 빨라집니다 | 리뷰 속도 개선 효과 |
| 어떻게 도입할까 | 도입 경로 |
| 정리하며 | 핵심 정리 |

세부 규칙:

- 물음표·느낌표·마침표로 끝내지 않는다. 제목 안의 구분에는 `—`(em dash) 또는 `·`를 쓴다.
- `~다 / ~요 / ~자 / ~까 / ~죠 / ~네` 등 종결어미로 끝내지 않는다.
- 부제(영문 서브타이틀)도 명사구로 쓴다: `Parallel Agent Orchestration`(O),
  `Run agents in parallel`(X).
- 두 부분 제목은 `핵심어 — 보조 설명(명사구)` 형태로 통일한다.
  예: `Annotate AI Diff — 라인 단위 리뷰 회신`
- 덱을 만든 뒤 제목 텍스트를 모아 마지막 글자를 점검하고, 서술형이 남아 있으면 명사구로 고친다.

## 제목 숫자 표현 금지 (필수)

슬라이드 제목, 부제, 섹션 간지 제목, 목차 항목, 소제목(label), 카드 제목에 **개수를 세는 숫자 표현을 쓰지 않는다.**
"몇 개인지"가 아니라 **그 슬라이드가 실제로 다루는 내용**이 드러나는 직관적인 제목을 쓴다. 비유적 표현도 피한다.

- 금지 패턴: `N가지`, `N개`, `N단계`, `N편`, `N요소`, `N대`, `N계층`, `N선`, `Top N`, `N Steps`, `Five ~`,
  그리고 수사로 세는 표현(`한 가지`, `두 가지`, `세 가지`, `네 편`, `다섯 계층`, `여섯 가지` 등)
- 교정 예:

| 나쁨 | 좋음 |
|------|------|
| 컨텍스트 계보 네 편 | RAG에서 컨텍스트 엔지니어링까지 연구 과정 |
| 실행 위치 세 가지 | 로컬 · 워크트리 · 클라우드 실행 위치 비교 |
| 앱에서 시작하는 네 단계 | 앱 설치부터 첫 메시지까지 |
| 앱이 권하는 프롬프트 4요소 | 목표 · 맥락 · 출력 · 경계로 짜는 프롬프트 |
| 다섯 계층으로 읽는 이유 | 에이전트 공학의 구성 요소와 병목 진단 |
| 하네스의 여섯 가지 런타임 책임 | 하네스가 책임지는 런타임 영역 |
| 성공하는 팀의 5가지 습관 | 성공하는 팀의 공통 습관 |

- 요령: 항목들이 무엇인지 직접 나열하거나(`로컬 · 워크트리 · 클라우드`), 항목을 묶는 상위 개념으로 부르거나(`연구 과정`,
  `런타임 영역`), 슬라이드의 결론을 명사구로 쓴다.
- 예외(허용): 고유명사·제품명·버전·연도·서지 정보에 포함된 숫자(`GPT-6.1`, `Terminal-Bench 2`, `Author et al. (2024)`),
  섹션 간지의 큰 번호(01, 02 …)와 카드·단계의 순번 라벨, 본문·표·통계 콜아웃의 수치.
- 덱을 만든 뒤 모든 제목 텍스트를 모아 숫자와 `가지 · 개 · 단계 · 편 · 요소 · 계층` 패턴을 검사하고, 남아 있으면 고친다.
  (제목 명사형 종결 규칙과 함께 점검한다.)

## 한국어 문장 윤문 (필수)

슬라이드 화면에 들어가는 모든 한국어 문장(제목·소제목·카드·불릿·강조 박스·간지 부제·표)을
짧고 직관적으로 쓴다. 불필요한 꾸밈말은 AI가 쓴 티(AI Slop)로 읽히므로 모두 걷어낸다.
발표 대본(슬라이드 노트)과 사용자가 지정한 프롬프트 원문은 이 절의 대상이 아니다(6번 AI Slop 단어 금지는 대본에도 적용)
(단, 프롬프트 안의 "반드시" 같은 강조어는 뺀다).

**1. 꾸밈말·과장 부사 제거**

다음 표현은 쓰지 않는다: `훨씬`, `크게`, `반드시`, `꼭`, `가장 확실한`, `특히 중요합니다`,
`핵심입니다`, `체감`, `깨끗하게`, `알아서`, `마음대로`, `바로`, `그냥`, `아예`, `~하는 편이 확실합니다`.

| 나쁨 | 좋음 |
|------|------|
| 처음부터 만드는 것보다 훨씬 빠릅니다 | 레이아웃과 조작 요소 구성 참고 |
| 원본 데이터 폴더에서 작업할 때 특히 중요합니다 | 원본 데이터 보호 |
| 서랍을 지우면 원래 상태로 깨끗하게 돌아갑니다 | 폴더를 지우면 원래 상태로 돌아갑니다 |
| 분석용 사본을 만들 때 아예 빼는 편이 확실합니다 | 성명·연락처·주소 열은 분석용 사본에서 뺍니다 |

**2. 권유·명령형 어미 금지 — 짧은 명사구 또는 사실 한 문장(합니다체)**

`~하시면 됩니다`, `~하십시오`, `~하세요`, `~습관을 들이십시오`, `~두시면 됩니다` 금지.

| 나쁨 | 좋음 |
|------|------|
| 급하지 않으면 Standard 로 두시면 됩니다 | 평소에는 Standard |
| 마지막 검증을 통과한 뒤에 보고서를 여는 습관을 들이십시오 | 보고서는 검증 통과 후 확인합니다 |
| 서식은 나중에 손대셔도 됩니다. 처음에는 값이 맞는지에 집중하십시오 | 서식보다 값 검증을 먼저 합니다 |
| 높일수록 오래 생각하고 토큰을 더 씁니다 | 높을수록 느리고 토큰 사용 증가 |

**3. 강조 박스는 `주제어 — 사실 한 줄`**

비유·격언·감상형 문장을 쓰지 않는다.

| 나쁨 | 좋음 |
|------|------|
| 감춘 항목을 밝히는 한 줄이 대시보드의 신뢰를 만듭니다 | (삭제하거나) 숨긴 개인정보 열 명시 |
| 길어 보이지만 여섯 덩어리입니다 — … | 구성 — 역할·환경 · 확인 절차 · … |
| 작업할 방을 정해 주는 것입니다 — 집 전체를 열어 주는 대신 … | 샌드박스 — Codex가 읽고 쓰고 실행할 수 있는 폴더와 명령의 범위 |
| 검증 통과 문구를 확인하는 습관 — 조용히 틀린 숫자를 막는 가장 확실한 방법 | 보고서는 '검증 통과'를 확인한 뒤에 엽니다 |

**4. 추상어 대신 직관적 단어 — 대상과 동작을 드러낸다**

제목·간지·소제목·카드 제목만 읽어도 무엇을 하는 장인지 알 수 있어야 한다.

| 나쁨 (추상어) | 좋음 (직관적) |
|------|------|
| 오늘 쓸 도구 | 데이터 분석 도구 |
| 대화에서 코드로 | 코드로 분석하는 이유 |
| 모델 고르기 | Codex 모델 선택 |
| uv의 역할 | uv가 하는 일 |
| 조작 요소 | 필터 · 슬라이더 만들기 |
| 전체 파이프라인 | 전체 작업 순서 |
| 오늘 할 일 | 실습 순서 |
| 불러오기와 품질 점검 | 데이터 불러오기와 결측 · 중복 확인 |
| 룰로 실행 통제하기 | 룰로 명령 허용 · 차단하기 |
| 개발 환경 준비 (간지) | VS Code 설치와 설정 |
| 편집기에서 코드 요청 (간지) | VS Code에서 Codex 사용 |
| 오늘 여기서 칠 명령 / 주요 명령 다섯 개 | 주요 uv 명령어 |
| 이럴 때 씁니다 (표 머리글) | 예시 |
| 생김새 / 예전에는 / 지금은 (표 머리글) | 특징 / 기존 방식 / uv 사용 시 |
| 받게 될 결과 / 받게 될 파일 구조 | 출력 예시 / 생성되는 엑셀 파일 구조 |
| 원칙 / 재현 가능 / 기준 표 하나 | 지킬 규칙 / 같은 환경 재현 / 같은 집계표 사용 |
| 선택 영역이 맥락이 됩니다 | 선택한 코드가 요청에 함께 전달 |
| 작업 가능 범위 — 기술적 경계 | 읽고 쓰고 실행할 수 있는 범위를 제한 |

세부 규칙:

- **한 단어 소제목 금지** — 대상을 붙인다: `설치` → `uv 설치 명령`, `만들기` → `AGENTS.md 만들기`,
  `특징` → `marimo 특징`, `준비` → `Codex 확장 설치`.
- **현장 말투 금지** — `오늘`, `여기서`, `칠 명령`, `이렇게 쓰십시오`, `오늘의 목표` 같은 강의 구어를
  화면에 쓰지 않는다(`오늘의 목표` → `이 강의에서 만드는 것`).
- **내부 전문어·은유를 구체어로** — `맥락`, `경계`, `파이프라인`, `패널`, `서랍`, `덩어리` 대신
  실제 대상(코드, 폴더, 명령, 작업 순서, 표)을 쓴다.
- **같은 대상은 덱 전체에서 같은 이름**으로 부른다(목차·간지·본문 제목 일치).

**5. 도판 아래 설명 캡션 금지**

그림 아래에 `공식문서의 여섯 영역 구성`, `셀 사이의 의존 관계와 반응형 재계산 과정` 같은
설명 문구를 달지 않는다. 그림의 의미는 제목과 옆 불릿이 전달한다.
외부 자료 이미지일 때만 `출처: …` 한 줄과 URL을 남긴다.

**6. AI Slop 단어 금지 — 사람이 실제로 쓰는 단어로**

AI가 쓴 티가 나는 추상어·번역투 단어를 쓰지 않는다. **이 항목은 화면 문장과 발표 대본 모두에 적용한다.**

| 나쁨 (AI Slop) | 좋음 (실제로 쓰는 말) |
|------|------|
| 흐름 (학습 흐름 · 분석 흐름 · 호출 흐름 · 발표 흐름) | 과정 · 순서 · 경로 (학습 순서 · 분석 과정 · 호출 경로 · 발표 순서) |
| 만들 결과 | 예상 결과 |
| 출발점 | 기본 설정 · 기본 모델 |
| 핵심 발견 | 주요 결과 |
| 인사이트 | 분석 결과 |
| 생태계 | 종류 |
| 완성물 | 결과물 |
| 검증 증거 | 검증 기록 |

- `흐름`은 제목 종결어로도 쓰지 않는다. 문맥에 따라 `과정`, `순서`, `경로`, `구성`, `절차` 가운데 고른다.
- 표에 없는 단어도 같은 기준으로 판단한다. 소리 내어 읽었을 때 사람이 회의에서 쓰지 않을 말이면 바꾼다.

**윤문 QA** — 덱을 만든 뒤 슬라이드 텍스트를 모아 아래 패턴을 검색하고, 걸리면 고친다.
AI Slop 단어(`SLOP`)는 발표 대본에서도 검색한다.

```bash
python3 - <<'EOF'
import re
from pptx import Presentation
SLOP = r"흐름|만들 결과|출발점|핵심 발견|인사이트|생태계|완성물|검증 증거"
BAD = SLOP + r"|훨씬|크게|반드시|꼭 |가장 확실|특히 중요|핵심입니다|체감|깨끗하게|알아서|마음대로|하시면 됩니다|하십시오|하세요|습관|오늘 |이럴 때|요령|덩어리|맥락"
p = Presentation("deck.pptx")
for i, sl in enumerate(p.slides, 1):
    for sh in sl.shapes:
        if sh.has_text_frame:
            for m in re.finditer(BAD, sh.text_frame.text):
                print(i, m.group(), "|", sh.text_frame.text[:60])
    note = sl.notes_slide.notes_text_frame.text if sl.has_notes_slide else ""
    for m in re.finditer(SLOP, note):
        print(i, "대본:", m.group())
EOF
```

## 표지 날짜 표기 금지 (필수)

**표지(첫 슬라이드)에는 연도·월·날짜를 어떤 형태로도 표기하지 않는다.**

- 금지 예: `2026.01`, `2026-08`, `2026년 8월`, `Aug 2026`, `2026`, `v2026.1`.
- 킥커는 날짜 대신 **주제·분류·맥락**만 담는다.
  - 나쁨: `naver cloud platform · application services · 2026.08`
  - 좋음: `naver cloud platform · application services · console guide`
- 하단 키워드 라인에도 연도를 나열하지 않는다.
  - 나쁨: `keyword 2006 · keyword 2014 · keyword 2022`
  - 좋음: `keyword one · keyword two · keyword three`
- 예외는 **인용 자료의 발행 연도**뿐이다. 본문 슬라이드의 캡션·참고문헌·타임라인에서
  `Author et al. (2020)`처럼 서지 정보의 일부로 쓰는 연도는 허용한다.
  표지·간지에는 그 경우에도 쓰지 않는다.
- 덱을 만든 뒤 첫 슬라이드 텍스트에 4자리 숫자(연도 패턴)가 있는지 확인하고, 있으면 제거한다.

## 폰트 선택 (필수)

**폰트는 페이퍼로지(Paperlogy) 한 가족만 쓴다.** 다른 폰트를 섞지 않고, 글자의 역할(제목인지 내용인지)에 맞는
굵기를 골라 위계를 만든다.

| 역할 | 상수 | 폰트 | 쓰는 곳 |
|------|------|------|---------|
| 디스플레이 | `DF` | `Paperlogy 8 ExtraBold` | 표지 대제목(80pt), 간지 큰 번호(120pt) |
| 제목 | `TF` | `Paperlogy 7 Bold` | 슬라이드 제목, 간지 제목, "감사합니다", 통계 숫자, 목차 번호 |
| 소제목·강조 | `LF` | `Paperlogy 6 SemiBold` | 소제목(label), 카드 제목, 목차 항목, 표 헤더·첫 열, 수식·코드, 결론 한 줄, 타임라인 연도·이름 |
| 보조 정보 | `MF` | `Paperlogy 5 Medium` | 킥커, 캡션·출처, 푸터, 순번, URL, 참고문헌 서지 |
| 본문 | `BF` | `Paperlogy 4 Regular` | 불릿, 설명문, 표 본문, 요약 문장 |
| 부제 | `SF` | `Paperlogy 3 Light` | 표지 영문 부제 |

고르는 기준:

- **제목** — 슬라이드에서 가장 먼저 읽는 한 줄은 `TF`. 표지 대제목과 간지 큰 번호처럼 80pt 이상으로 쓰는 글자는 `DF`.
- **내용** — 문장으로 읽는 글은 `BF`. 내용 안에서 한 줄을 강조할 때는 `LF`로 바꾼다.
- **내용을 묶는 이름** — 소제목·카드 제목·표 머리글은 `LF`.
- **곁들이는 정보** — 킥커·출처·URL·푸터는 `MF`.
- 같은 역할은 덱 전체에서 같은 굵기를 쓴다.
- `Paperlogy 1 Thin`, `2 ExtraLight`, `9 Black`은 쓰지 않는다.

세부 규칙:

- 페이퍼로지는 **굵기마다 별도 패밀리**로 설치된다. `bold: true`를 쓰면 이미 굵은 패밀리에 가짜 굵기가
  덧입혀지므로 쓰지 않는다. 굵기는 `fontFace`로만 정한다.
- 폰트명은 영문 설치명 그대로 쓴다: `Paperlogy 7 Bold`. 한국어 윈도우 글꼴 목록에는 `페이퍼로지 7 Bold`로
  보이지만 같은 폰트다. `Paperlogy`, `Paperlogy Bold`, `Paperlogy-7Bold`처럼 줄이거나 바꿔 쓰지 않는다.
- 수식·코드도 페이퍼로지(`LF`)로 쓴다. 가변폭 폰트이므로 공백을 여러 개 넣어 열을 맞추지 않는다.
  열 맞춤이 필요하면 표나 별도 텍스트 박스로 나눈다.
- 이탤릭·밑줄로 강조하지 않는다. 강조는 굵기(`LF`)와 액센트 색으로만 한다(하이퍼링크 밑줄은 예외).

**폰트 QA** — 덱을 만든 뒤 슬라이드 XML의 폰트명을 모아 페이퍼로지 외 폰트와 `bold` 지정이 없는지 확인한다.

```bash
python3 - <<'EOF'
import re, zipfile
z = zipfile.ZipFile("deck.pptx")
fonts, bold = {}, 0
for n in z.namelist():
    if re.match(r"ppt/slides/slide\d+\.xml", n):
        x = z.read(n).decode("utf-8")
        x = re.sub(r"<a:buFont[^>]*/>", "", x)  # 불릿 기호용 폰트는 제외
        for f in re.findall(r'typeface="([^"]+)"', x):
            fonts[f] = fonts.get(f, 0) + 1
        bold += len(re.findall(r'\bb="1"', x))
for f, c in sorted(fonts.items()):
    print("OK  " if re.fullmatch(r"Paperlogy [3-8] \w+", f) else "교체", f, c)
print("bold 지정:", bold, "(0이어야 한다)")
EOF
```

## 핵심 규칙 (엄수)

- **팔레트**: 본문 배경 순백 `FFFFFF`, 잉크 `111111`, 액센트 코발트 블루 `0047AB`, 보조 회색 `888888`,
  구분선 `DDDDDD`, 카드 `F5F7FA`. 반전면(표지·간지) 전용 보조색: 라이트 블루 `C9DCF5`.
  액센트는 한 가지 블루만 사용 — 다색 금지.
- **폰트**: 페이퍼로지 한 가족만 쓴다. 표지 대제목·간지 번호 `Paperlogy 8 ExtraBold`, 제목 `Paperlogy 7 Bold`,
  소제목·카드 제목·수식 `Paperlogy 6 SemiBold`, 킥커·캡션·URL `Paperlogy 5 Medium`, 본문 `Paperlogy 4 Regular`,
  표지 영문 부제 `Paperlogy 3 Light`. `bold: true`는 쓰지 않는다(위 "폰트 선택" 절).
- **제목은 명사형으로 종결**한다(위 "제목 명사형 종결" 절).
- **제목에 개수 표현을 쓰지 않는다**(위 "제목 숫자 표현 금지" 절).
- **화면 문장은 꾸밈말 없이 짧고 직관적으로** 쓴다(위 "한국어 문장 윤문" 절).
  그림 아래 설명 캡션은 달지 않고, 외부 이미지에만 출처를 표기한다.
- **AI Slop 단어 금지**: `흐름`·`만들 결과` 등을 쓰지 않고 `과정`·`예상 결과`처럼 실제로 쓰는 말로 쓴다
  (위 "한국어 문장 윤문" 절 6번. 화면과 대본 모두).
- **푸터에는 덱 주제만** 쓴다. 날짜·문서 확인일(`docs checked 2026-12-27` 등)을 넣지 않는다.
- **덱의 맨 마지막 장은 간지 디자인의 "감사합니다" 장표**로 닫는다. 글자는 간지 제목과 같은 38pt로 하고
  더 키우지 않는다(아래 "마무리 장표" 절).
- **시그니처 요소**(본문 슬라이드 반복): 좌측 가장자리 파란 수직 바(폭 0.09"),
  소문자 킥커(`MF`, 레터스페이싱 +3), 제목 아래 1px 회색 수평 구분선.
- **표지(첫 슬라이드)와 섹션 간지는 반드시 반전면**: 슬라이드 전면을 코발트 블루 `0047AB`로
  **풀 블리드**로 덮고(좌측 수직 바 없음 — 흰 띠·빈 여백이 남으면 안 된다), 텍스트·라인은
  흰색/라이트 블루로 반전한다. 흰 배경 표지·간지 금지. (아래 "반전면(표지·간지)" 절 참조.)
- **금지**: 표지의 연도·월 표기, 서술형 제목, 제목의 개수 표현, 페이지 번호, 장식용 원형·도형 모티프(의미 전달용
  플랫 아이콘은 예외), 제목 밑줄, 둥근 모서리, 그림자, 다색 액센트, 페이퍼로지 외 폰트, `bold: true`,
  `#` 접두사 hex, 8자리 hex, 옵션 객체 재사용.
- **참고문헌/참고 자료 제목에 안내 문구를 붙이지 않는다.** "— 클릭 시 원문 이동",
  "— 클릭 시 원문으로 이동" 같은 꼬리 문구 금지. 제목은 "참고문헌" 또는 "참고 자료"만 쓴다.
  (하이퍼링크는 그대로 걸되, 클릭 안내를 텍스트로 쓰지 않는다.)
- 텍스트 좌측 정렬 엄수(제목 포함). 모든 요소를 그리드에 정렬.
- **링크는 "원문"·"바로가기" 같은 라벨 대신 URL 주소를 그대로 표기**하고 하이퍼링크를 건다.
  (`Paperlogy 5 Medium`, 파란색 — 반전면에서는 라이트 블루, 캡션은 8.5pt / 목록은 7.5~9pt)
- 도판은 1px 회색 테두리 프레임. 외부 자료 도판만 하단 캡션(`MF`, 출처: 저자 (연도), arXiv:ID, Fig. N)
  + 다음 줄에 URL. 직접 만든 도해에는 설명 캡션을 달지 않는다.
- 수식·코드는 연회색(`F5F7FA`) 박스 안 `Paperlogy 6 SemiBold`로. 공백으로 열을 맞추지 않는다.
- 텍스트만 있는 슬라이드 금지 — 도판, 표, 수식 박스, 통계 콜아웃, 인포그래픽 막대,
  플랫 아이콘 카드 중 하나 이상.

## 반전면(표지·간지) — 필수 규격

표지와 섹션 간지는 **코발트 블루 `0047AB` 전면(풀 블리드) 배경 + 반전 타이포그래피**로 만든다.
좌측 수직 바를 포함해 어떤 흰 띠·여백도 남기지 않는다.

공통:

- 배경: 슬라이드 전체 `0047AB` (수직 바 없음).
- 제목·초대형 번호·수평선: `FFFFFF`.
- 킥커·요약문·캡션·키워드 라인: 라이트 블루 `C9DCF5`.
- 반전면에는 회색(`888888`)을 쓰지 않는다 — 대비 부족. 푸터 없음.
- 하이퍼링크 텍스트는 `C9DCF5` 그대로 표기.
- 표지 킥커에 날짜를 넣지 않는다 ("표지 날짜 표기 금지" 절 참조).
- 대제목·간지 제목도 명사형으로 끝맺고, 개수 표현을 쓰지 않는다.

**base 헬퍼 (`inverted` 옵션 지원 — 반전면은 수직 바를 그리지 않는다)**

```js
function base(s, opts = {}) {
  pageNo++;
  s.background = { color: opts.inverted ? ACC : "FFFFFF" };
  if (!opts.inverted) {
    s.addShape("rect", { x: 0, y: 0, w: 0.09, h: H, fill: { color: ACC } });
  }
  if (!opts.noFooter) {
    s.addText(FOOTER, { x: ML, y: 7.05, w: 5.5, h: 0.3, fontFace: MF, fontSize: 9, color: GRAY, margin: 0, charSpacing: 2 });
  }
  if (NOTES[pageNo - 1]) s.addNotes(NOTES[pageNo - 1]);
  return s;
}
```

**sectionCover 헬퍼 (반전형)**

```js
function sectionCover(num, titleTxt, subTxt, engTxt) {
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  s.addText(num, { x: ML, y: 1.1, w: 5, h: 2.2, fontFace: DF, fontSize: 120, color: "FFFFFF", margin: 0 });
  s.addShape("line", { x: ML, y: 3.65, w: 4.2, h: 0, line: { color: "FFFFFF", width: 2 } });
  s.addText(titleTxt, { x: ML, y: 3.95, w: 11.5, h: 1.0, fontFace: TF, fontSize: 38, color: "FFFFFF", margin: 0 });
  s.addText(engTxt.toLowerCase(), { x: ML, y: 5.05, w: 11, h: 0.35, fontFace: MF, fontSize: 12, color: "C9DCF5", charSpacing: 3, margin: 0 });
  s.addText(subTxt, { x: ML, y: 5.55, w: 9.5, h: 0.9, fontFace: BF, fontSize: 14, color: "C9DCF5", margin: 0 });
  return s;
}
```

**타이틀(표지) 슬라이드 — 반전형 레이아웃 (날짜 없음, 명사형 제목, 대제목 `DF` · 영문 부제 `SF`)**

```js
{
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  // 킥커: 주제 · 분류 · 맥락 — 연도·월을 넣지 않는다
  s.addText("topic · category · context", { x: ML, y: 0.85, w: 10, h: 0.35, fontFace: MF, fontSize: 12, color: "C9DCF5", charSpacing: 3, margin: 0 });
  s.addText("한글 대제목", { x: ML, y: 1.55, w: 12.2, h: 1.7, fontFace: DF, fontSize: 80, color: "FFFFFF", margin: 0 });
  s.addText("English Subtitle", { x: ML, y: 3.3, w: 11.9, h: 0.9, fontFace: SF, fontSize: 38, color: "C9DCF5", margin: 0 });
  s.addShape("line", { x: ML, y: 4.55, w: MR - ML, h: 0, line: { color: "FFFFFF", width: 1 } });
  s.addText("한 줄 요약 — 이 덱이 다루는 내용", { x: ML, y: 4.8, w: 10.5, h: 0.45, fontFace: BF, fontSize: 17, color: "FFFFFF", margin: 0 });
  // 키워드 라인도 연도 나열 금지
  s.addText("keyword one · keyword two · keyword three", { x: ML, y: 5.4, w: 11, h: 0.35, fontFace: MF, fontSize: 10.5, color: "C9DCF5", charSpacing: 2, margin: 0 });
}
```

로고 등 이미지는 반전 배경 위에서도 잘 보이는 것만 배치한다(투명 배경 PNG 권장).

## 마무리 장표(감사합니다) — 필수 규격

덱의 **맨 마지막 장**은 간지와 같은 반전면 디자인의 "감사합니다" 장표로 닫는다.
참고문헌(참고 자료)은 그 바로 앞 장에 둔다.

- 배경은 `0047AB` 풀 블리드, 푸터·수직 바·아이콘 없음(반전면 공통 규격).
- 간지의 초대형 번호(120pt)는 넣지 않는다.
- **"감사합니다"는 간지 제목과 같은 38pt**로 쓴다. 표지 대제목(80pt)처럼 키우지 않는다.
- 구성: 2px 흰색 수평선 → "감사합니다"(38pt 흰색) → 영문 킥커(`thank you · q&a`, 라이트 블루)
  → 덱 제목 한 줄(라이트 블루 14pt). 느낌표·이모지·꾸밈 문구를 붙이지 않는다.
- 발표 대본은 핵심 요약 → 감사 인사 → Q&A 유도 순으로 쓴다.

```js
/** 마무리 장표 — 간지 디자인, 큰 번호 없음, 제목 38pt */
function closingCover(deckTitle, titleTxt = "감사합니다", engTxt = "thank you · q&a") {
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  s.addShape("line", { x: ML, y: 3.65, w: 4.2, h: 0, line: { color: "FFFFFF", width: 2 } });
  s.addText(titleTxt, { x: ML, y: 3.95, w: 11.5, h: 1.0, fontFace: TF, fontSize: 38, color: "FFFFFF", margin: 0 });
  s.addText(engTxt.toLowerCase(), { x: ML, y: 5.05, w: 11, h: 0.35, fontFace: MF, fontSize: 12, color: "C9DCF5", charSpacing: 3, margin: 0 });
  s.addText(deckTitle, { x: ML, y: 5.55, w: 10.2, h: 0.9, fontFace: BF, fontSize: 14, color: "C9DCF5", margin: 0, valign: "top" });
  return s;
}
```

## 플랫 아이콘 (의미 전달용)

카드·라벨의 이해를 높이는 모노라인 플랫 아이콘 규격. 배경 배지 없이 라인만 사용한다.

**스타일 규칙**

- 코발트 블루 `#0047AB` 단색 stroke, stroke-width 2, round cap/join, fill 없음, 투명 배경.
- 24×24 viewBox(lucide 스타일) → 192px PNG로 렌더링(cairosvg). 원형·사각 배경 배지, 다색, 채움 금지.
- 크기 0.32", 배치는 두 가지만: (a) 카드 우상단 `x + w - 0.52, y + 0.16`,
  (b) 라벨 좌측 `x, y + 0.01` + 라벨 텍스트를 `x + 0.45`로 이동.
- 아이콘은 항목 의미와 1:1로 대응시킨다(수집=plug, DB=database, 분석=chart, 배포=rocket 등).
  의미 없는 장식 배치는 금지.
- 반전면(표지·간지)에는 아이콘을 두지 않는다. 꼭 필요하면 stroke를 `#FFFFFF`로 렌더링한 별도 PNG를 쓴다.

**아이콘 생성 (make_icons.py — cairosvg 필요: `pip install cairosvg --break-system-packages`)**

```python
import os, cairosvg
ACC = "#0047AB"
ICONS = {
  "target": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  "plug": '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  "chart": '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  "globe": '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  "code": '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  "database": '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>',
  "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  "briefcase": '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  "dashboard": '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
  "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  "sliders": '<line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/><line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="22"/>',
  "grid": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  "merge": '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
  "zap": '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/>',
  "filter": '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46"/>',
  "hash": '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
  "layers": '<polygon points="12 2 2 7 12 12 22 7"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  "scatter": '<path d="M3 3v18h18"/><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="6" r="1.5"/><circle cx="12" cy="13" r="1.5"/><circle cx="18" cy="15" r="1.5"/><circle cx="7" cy="16" r="1.5"/>',
  "star": '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"/>',
  "bot": '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><path d="M9 13v2"/><path d="M15 13v2"/>',
  "presentation": '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  "monitor": '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  "check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  "award": '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  "rocket": '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  "search": '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
}
TPL = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" '
       'stroke="{c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{body}</svg>')
os.makedirs("icons", exist_ok=True)
for name, body in ICONS.items():
    cairosvg.svg2png(bytestring=TPL.format(c=ACC, body=body).encode(),
                     write_to=f"icons/{name}.png", output_width=192, output_height=192)
```

새 아이콘이 필요하면 같은 24×24 stroke 스타일(lucide 계열)의 path를 dict에 추가한다.

**pptxgenjs 헬퍼** — build-template.js에 이미 포함되어 있다. 직접 작성할 때만 아래를 복사한다.

```js
/** 플랫 아이콘 (코발트 블루 모노라인 PNG, 배경 없음) */
function icon(s, name, x, y, size) {
  const sz = size || 0.34;
  s.addImage({ path: "icons/" + name + ".png", x, y, w: sz, h: sz });
}

/** 카드: 순번 + 우상단 아이콘 + 제목(명사형) + 설명 */
function card(s, num, titleTxt, descTxt, x, y, w, h, iconName) {
  s.addShape("rect", { x, y, w, h, fill: { color: SOFT }, line: { color: LINE, width: 1 } });
  s.addText(num, { x: x + 0.18, y: y + 0.14, w: 1, h: 0.28, fontFace: MF, fontSize: 10.5, color: ACC, charSpacing: 2, margin: 0 });
  if (iconName) icon(s, iconName, x + w - 0.52, y + 0.16, 0.32);
  s.addText(titleTxt, { x: x + 0.18, y: y + 0.44, w: w - 0.36, h: 0.34, fontFace: LF, fontSize: 14, color: INK, margin: 0 });
  s.addText(descTxt, { x: x + 0.18, y: y + 0.8, w: w - 0.36, h: h - 0.95, fontFace: BF, fontSize: 10.5, color: GRAY, margin: 0, valign: "top" });
}

/** 아이콘 + 라벨 (라벨 좌측 아이콘) */
function iconLabel(s, iconName, txt, x, y, w, opts = {}) {
  icon(s, iconName, x, y + 0.01, 0.32);
  s.addText(txt, { x: x + 0.45, y: y, w: w - 0.45, h: 0.38, fontFace: LF, fontSize: opts.size || 15, color: opts.color || INK, margin: 0 });
}
```

## 발표 대본(슬라이드 노트) 지침

- 슬라이드당 약 2분 = 한국어 6~8문장, 합니다체. 인사(첫 장)→핵심 주장→근거(원문 수치)→다음
  슬라이드 연결 순.
- 첫 슬라이드는 전체 개요와 소요 시간, 마지막 "감사합니다" 장표는 핵심 요약과 감사 인사, Q&A 유도로 닫는다.
- 대본에도 `흐름`·`만들 결과` 같은 AI Slop 단어를 쓰지 않는다.
- 과장 어휘(압도적·획기적·독보적)와 기계적 열거(첫째/둘째), 번역투를 피한다.
- 대본은 명사형 종결 규칙의 대상이 아니다 — 자연스러운 합니다체 문장으로 쓴다.

## pptxgenjs 주의사항

pptx 스킬(문서 생성)의 gotcha를 그대로 따른다. 특히: `pres.layout = "LAYOUT_WIDE"`(13.33×7.5)를
슬라이드 추가 전에 설정, hex에 `#` 금지, `bold: true` 금지(굵기는 `fontFace`의 페이퍼로지 굵기로 지정), `bullet: { code: "2013" }`로 대시 불릿, 각 항목
`breakLine: true` + `paraSpaceAfter`, 하이퍼링크는 텍스트 런의 `hyperlink: { url, tooltip }`,
텍스트 박스 `margin: 0`, 완료 후 `validate.py` 실행.

