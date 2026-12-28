# Swiss Modern Blue Deck

![Swiss Modern Blue 예시 슬라이드 9종 미리보기 — 표지·목차·섹션 간지·카드·수식·비교표·통계·타임라인·참고문헌](assets/preview-3x3.png)

> 예시 덱 9슬라이드(오토인코더 표현 학습 리뷰)로 본 디자인 미리보기. 재현 스크립트는 [`examples/`](examples/)에 있습니다.

스위스 모던(인터내셔널 타이포그래피) 스타일에 **코발트 블루(`#0047AB`)** 액센트를 적용한
PPTX 발표 덱을 [pptxgenjs](https://gitbrent.github.io/PptxGenJS/)로 생성하는 **범용 에이전트 스킬(Agent Skill)**입니다.
`SKILL.md` 표준 형식으로 되어 있어 **Claude, Gemini, ChatGPT(Codex)** 에서 같은 폴더를 그대로 씁니다.
논문·기술 리뷰, 리서치 요약, 기업 보고, 강의 실습 덱에 맞춰 도판 인용·출처 링크·플랫 아이콘·발표 대본 컨벤션을 표준화합니다.

## 지원 환경

| 환경 | 설치 방법 | 호출 |
|------|-----------|------|
| **Claude Code** | `~/.claude/skills/`에 클론 | `/swiss-modern-blue-deck` 또는 자연어 |
| **Gemini CLI** | `gemini skills install <저장소 URL>` | 자연어 (`/skills list`로 인식 확인) |
| **Codex** (CLI · IDE 확장) | `~/.agents/skills/`에 클론 | `$swiss-modern-blue-deck` 또는 `/skills` |
| **ChatGPT** | 스킬 ZIP 업로드 | 자연어 (관련 요청에 자동 적용) |
| **Gemini 앱** | 스킬 ZIP 업로드 | 입력창에 `/` 입력 후 스킬 선택, 또는 자연어 |
| 그 밖의 AI 도구 | `SKILL.md`와 `references/` 파일 첨부 | "첨부한 SKILL.md 규칙대로 만들어 줘" |

`SKILL.md` 프런트매터(`name`, `description`)와 본문 규칙은 특정 도구에 묶여 있지 않습니다.
[Agent Skills](https://agentskills.io) 형식을 읽는 다른 도구(Cursor, GitHub Copilot 등)에서도 같은 방식으로 쓸 수 있습니다.

## 특징

- **반전면 표지·간지** — 표지와 섹션 간지는 코발트 블루 풀 블리드 배경 + 흰색 반전 타이포그래피.
- **시그니처 본문** — 순백 배경, 좌측 파란 수직 바, 소문자 모노 킥커, 제목 아래 얇은 구분선.
- **한국어 윤문 규칙** — 제목 명사형 종결, 개수 표현 금지, 꾸밈말(AI Slop) 제거, `흐름`·`만들 결과` 같은 단어 대신 `과정`·`예상 결과` 사용.
- **마무리 장표** — 덱의 맨 마지막 장은 간지 디자인의 "감사합니다"(38pt, 큰 번호 없음).
- **날짜 없는 푸터** — 푸터에는 덱 주제만 쓰고 날짜·문서 확인일을 넣지 않음.
- **출처 하이퍼링크** — 도판 캡션·참고문헌에 URL을 그대로 표기하고 클릭 링크 연결.
- **플랫 아이콘** — 코발트 블루 모노라인(lucide 계열) 아이콘을 의미 전달용으로 사용.
- **발표 대본** — 슬라이드당 약 2분(한국어 6~8문장, 합니다체) 노트를 자동 첨부.

## 저장소 구성

```
swiss-modern-blue-deck/
├── SKILL.md                     # 스킬 본체 (프런트매터 + 제작 규칙)
├── references/
│   ├── style.md                 # 팔레트·그리드·레이아웃·QA 규격
│   └── build-template.js        # pptxgenjs 시작 템플릿 (헬퍼 포함)
├── examples/                    # 미리보기 덱 재현 스크립트 (스킬 실행에는 필요 없음)
├── assets/                      # README 미리보기 이미지
├── README.md
└── LICENSE
```

이 저장소의 **루트가 곧 스킬 폴더**입니다. 스킬 실행에 필요한 파일은 `SKILL.md`와 `references/`뿐입니다.

## 사전 준비

| 항목 | 설명 |
|------|------|
| AI 에이전트 | `SKILL.md` 형식 스킬을 읽는 도구. Claude Code, Gemini CLI, Codex, ChatGPT, Gemini 앱 등. |
| Node.js 18+ | pptxgenjs 실행용. 덱 빌드 폴더에서 `npm install pptxgenjs`. |
| 폰트 | **G마켓 산스 Bold**, **나눔고딕**, **Consolas**. pptx를 *여는* PC에 설치되어 있어야 의도한 모양으로 렌더됩니다. 다운로드·설치는 아래 [폰트](#폰트) 참고. |
| (선택) Python + cairosvg | 플랫 아이콘 PNG 생성 시. `pip install cairosvg`. |
| (선택) Python + PyMuPDF | 논문 PDF에서 Figure 추출 시. `pip install pymupdf`. |
| (선택) LibreOffice | PDF 변환으로 시각 QA 할 때. |

### 실행 환경별 차이

- **터미널 에이전트**(Claude Code, Gemini CLI, Codex) — 내 PC에서 Node.js를 직접 실행해 `.pptx` 파일까지 만듭니다.
- **채팅 앱**(ChatGPT, Gemini 앱, Claude 앱) — 앱의 코드 실행 환경에서 Node.js와 pptxgenjs를 쓸 수 있으면 `.pptx`를 바로 받습니다.
  쓸 수 없는 환경이면 완성된 `build.js`를 받아 내 PC에서 `npm install pptxgenjs && node build.js`로 빌드합니다.

## 폰트

이 스킬이 만드는 덱은 세 가지 폰트를 씁니다. **pptx를 여는(발표하는) PC에 설치**되어 있어야
의도한 모양으로 렌더되며, 없으면 시스템 대체 폰트로 표시됩니다.

| 폰트 | 용도 | 라이선스 | 비고 |
|------|------|----------|------|
| **G마켓 산스 Bold** | 제목·섹션 번호·카드 제목·통계 숫자 | SIL Open Font License (무료, 상업 사용 가능) | Light/Medium/Bold 중 **Bold** 사용 |
| **나눔고딕** | 본문·불릿 | SIL Open Font License (무료, 상업 사용 가능) | 네이버 배포 |
| **Consolas** | 킥커·캡션·수식·URL(고정폭) | Microsoft 독점(번들) | Windows·MS Office에 기본 포함, 별도 무료 배포 없음 |

> 코드에서는 디자인 규격상 **시스템 설치명 그대로** 지정합니다: `G마켓 산스 Bold`, `나눔고딕`, `Consolas`.
> 영문 표기(`GmarketSans Bold`, `NanumGothic`)는 매칭에 실패하므로 쓰지 않습니다.

### 다운로드

- **G마켓 산스** — 지마켓 공식 배포 페이지: https://corp.gmarket.com/fonts/
  ("TTF 다운받기 / OTF 다운받기"로 zip 제공 · Light·Medium·Bold 포함)
- **나눔고딕** — 네이버 나눔글꼴: https://hangeul.naver.com/font
  · 또는 Google Fonts: https://fonts.google.com/specimen/Nanum+Gothic
- **Consolas** — Microsoft 전용 폰트라 별도 다운로드가 없습니다. Windows에는 기본 설치돼 있고,
  macOS는 **Microsoft Office**를 설치하면 함께 들어옵니다. 없으면 다른 고정폭 폰트로 대체됩니다.

### 폰트 설치

**macOS**

1. 내려받은 zip의 압축을 풉니다.
2. `.otf`/`.ttf` 파일을 모두 선택해 더블클릭 → **서체 설치**(서체 관리자). 또는 서체 관리자에서 `+`로 추가.
3. G마켓 산스는 **Bold** 굵기 파일이 설치됐는지 확인합니다.

**Windows**

1. zip 압축을 풉니다.
2. `.otf`/`.ttf` 파일을 선택 → 우클릭 → **설치**(또는 "모든 사용자용으로 설치").

설치 후 PowerPoint·키노트를 재시작하면 글꼴 목록에 `G마켓 산스 Bold`, `나눔고딕`이 나타납니다.

> 라이선스 문구는 변경될 수 있으니, 상업적 사용 전에는 각 폰트의 공식 배포처에서 최신 약관을 확인하세요.

## 설치

쓰는 도구에 맞는 절만 따르면 됩니다.

### Claude Code

개인 스킬(모든 프로젝트에서 사용):

```bash
git clone https://github.com/corazzon/swiss-modern-blue-deck.git ~/.claude/skills/swiss-modern-blue-deck
```

프로젝트 스킬(해당 저장소에서만 사용)은 프로젝트 루트에서:

```bash
git clone https://github.com/corazzon/swiss-modern-blue-deck.git .claude/skills/swiss-modern-blue-deck
```

### Gemini CLI

```bash
gemini skills install https://github.com/corazzon/swiss-modern-blue-deck.git
```

기본값은 사용자 범위(`~/.gemini/skills/`)입니다. 현재 프로젝트에만 설치하려면 `--scope workspace`를 붙입니다.
설치 후 `gemini skills list` 또는 세션 안의 `/skills list`로 인식 여부를 확인합니다.

### Codex (CLI · IDE 확장)

```bash
git clone https://github.com/corazzon/swiss-modern-blue-deck.git ~/.agents/skills/swiss-modern-blue-deck
```

프로젝트에만 두려면 저장소 루트의 `.agents/skills/swiss-modern-blue-deck`에 클론합니다.
Gemini CLI도 `~/.agents/skills/`를 읽으므로, 이 경로에 한 번 클론하면 Codex와 Gemini CLI에서 함께 쓸 수 있습니다.

### 한 번 받아 여러 도구에서 쓰기

`~/.agents/skills/`에 클론한 뒤 Claude Code에는 심볼릭 링크를 겁니다.

```bash
ln -s ~/.agents/skills/swiss-modern-blue-deck ~/.claude/skills/swiss-modern-blue-deck
```

### ChatGPT · Gemini 앱 (ZIP 업로드)

1. 업로드용 ZIP을 만듭니다. 스킬 실행에 필요한 `SKILL.md`와 `references/`만 담습니다.

   ```bash
   git clone https://github.com/corazzon/swiss-modern-blue-deck.git
   zip -r swiss-modern-blue-deck.zip swiss-modern-blue-deck/SKILL.md swiss-modern-blue-deck/references
   ```

2. 앱의 스킬 화면에서 ZIP을 올립니다.
   - **ChatGPT** — 사이드바 **Plugins** → **Skills** 탭 → **Add** → **Upload from your computer**.
     ([Skills in ChatGPT](https://help.openai.com/articles/20001066-skills-in-chatgpt). 스킬 기능이 열린 요금제·워크스페이스에서만 보입니다.)
   - **Gemini 앱**(웹) — 사이드바 **Customize** → **Skills** → **Create** → **Upload**.
     ([Create & manage skills for Gemini Apps](https://support.google.com/gemini?p=pn_skills))

메뉴 이름은 영문 화면 기준이며, 앱 버전과 언어 설정에 따라 다를 수 있습니다.

### 스킬 메뉴가 없는 계정·도구

`SKILL.md`, `references/style.md`, `references/build-template.js` 세 파일을 대화(또는 프로젝트 지식)에 첨부하고
"첨부한 SKILL.md 규칙대로 ○○ 주제 발표 덱을 만들어 줘"라고 요청합니다.

### 설치 경로 확인

폴더로 설치했다면 `<스킬 폴더>/swiss-modern-blue-deck/SKILL.md` 경로에 `SKILL.md`가 놓여야 합니다
(한 단계 더 들어간 `.../swiss-modern-blue-deck/swiss-modern-blue-deck/SKILL.md`가 되지 않도록 주의).

### 업데이트

- 클론한 폴더: 해당 폴더에서 `git pull`.
- Gemini CLI로 설치한 경우: `gemini skills install` 명령을 다시 실행.
- ChatGPT · Gemini 앱: 새 ZIP을 만들어 다시 업로드.

## 사용

1. 설치 후 새 세션(새 대화)을 시작하면 스킬이 인식됩니다.
2. 아래 중 하나로 호출합니다.
   - 자연어(모든 환경 공통): "스위스 모던", "스위스 블루", "논문 리뷰 덱", "출처 링크 포함 슬라이드",
     "발표 대본 포함 스위스 스타일", "플랫 아이콘 슬라이드" 등.
   - Claude Code: `/swiss-modern-blue-deck`
   - Codex: `$swiss-modern-blue-deck`
   - Gemini 앱: 입력창에 `/`를 입력하고 스킬 선택
   - 자연어 요청에 스킬이 붙지 않으면 "swiss-modern-blue-deck 스킬을 사용해서"라고 이름을 직접 적습니다.
3. 제작 과정(스킬이 자동으로 따릅니다):
   1. 콘텐츠 리서치를 먼저 끝냅니다(웹 검색·논문 PDF·파일).
   2. `references/style.md`의 팔레트·폰트·레이아웃·링크·대본 규격을 적용합니다.
   3. `references/build-template.js`를 시작점으로 복사해 슬라이드 블록만 교체합니다.
   4. 플랫 아이콘을 생성해 카드·라벨에 적용합니다.
   5. 모든 슬라이드에 약 2분 발표 대본을 넣습니다.
   6. 인용 자료의 출처·URL을 캡션과 참고문헌에 하이퍼링크로 달고, 맨 마지막 장을 "감사합니다" 장표로 닫습니다.
   7. QA(겹침·오버플로우·제목 규칙)를 1회 수정 후 마무리합니다.

### 템플릿으로 직접 빌드하기

AI 도구 없이 템플릿만으로 덱을 만들 수도 있습니다.

```bash
mkdir deck && cd deck
cp /path/to/swiss-modern-blue-deck/references/build-template.js build.js
npm install pptxgenjs
# build.js의 슬라이드 블록을 내용에 맞게 교체한 뒤
node build.js
```

디자인 상수(팔레트·폰트·여백)와 헬퍼(`base`, `kicker`, `sectionCover`, `card`, `icon` 등)는
`build-template.js` 상단에 정의되어 있습니다. 상세 규격은 [`references/style.md`](references/style.md)를 참고하세요.

## 디자인 규격 요약

| 역할 | HEX |
|------|-----|
| 배경(본문) | `FFFFFF` |
| 잉크 | `111111` |
| 액센트(코발트 블루) | `0047AB` |
| 보조 회색 | `888888` |
| 구분선 | `DDDDDD` |
| 카드 | `F5F7FA` |
| 반전면 배경 | `0047AB` |
| 반전면 보조(라이트 블루) | `C9DCF5` |

- **제목**: G마켓 산스 Bold · **본문**: 나눔고딕 · **모노(킥커·캡션·수식·URL)**: Consolas
- 액센트는 60-30-10 원칙으로 포인트에만 사용(다색 금지).

전체 규격은 [`references/style.md`](references/style.md), 제작 규칙은 [`SKILL.md`](SKILL.md)에 있습니다.

## 라이선스

[MIT](LICENSE)
