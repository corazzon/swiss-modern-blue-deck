/**
 * Swiss Modern Blue deck — pptxgenjs build template.
 * 복사해서 시작점으로 사용. 헬퍼는 그대로 두고 하단 슬라이드 블록만 교체.
 * 실행: npm install pptxgenjs && node build.js
 */
const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 — 슬라이드 추가 전에 반드시 설정

/* ---- 디자인 상수 (변경 금지) ---- */
const INK = "111111", ACC = "0047AB", GRAY = "888888", LINE = "DDDDDD", SOFT = "F5F7FA";
const INV = "C9DCF5";         // 반전면(표지·간지) 전용 라이트 블루
/* 폰트 — 페이퍼로지 한 가족, 굵기로 위계를 만든다.
 * 굵기마다 별도 패밀리로 설치되므로 bold: true를 쓰지 않고 역할에 맞는 상수를 고른다. */
const DF = "Paperlogy 8 ExtraBold"; // 디스플레이: 표지 대제목·간지 큰 번호
const TF = "Paperlogy 7 Bold";      // 제목: 슬라이드 제목·간지 제목·통계 숫자
const LF = "Paperlogy 6 SemiBold";  // 소제목·강조: label·카드 제목·표 헤더·수식·결론 문장
const MF = "Paperlogy 5 Medium";    // 보조 정보: 킥커·캡션·푸터·순번·URL
const BF = "Paperlogy 4 Regular";   // 본문: 불릿·설명·요약
const SF = "Paperlogy 3 Light";     // 표지 영문 부제
const H = 7.5, ML = 0.75, MR = 12.63;

const FOOTER = "deck topic — subtitle in lowercase"; // 덱 주제로 교체 (날짜·문서 확인일 금지)
const NOTES = [
  // 슬라이드 순서대로 발표 대본(한국어 6~8문장, 합니다체). base()가 자동 첨부.
  "슬라이드 1 대본 …",
];
let pageNo = 0;

/* ---- 헬퍼 ---- */
/** opts.inverted: 표지·간지용 코발트 블루 풀 블리드 (수직 바 없음) */
function base(s, opts = {}) {
  pageNo++;
  s.background = { color: opts.inverted ? ACC : "FFFFFF" };
  if (!opts.inverted) {
    s.addShape("rect", { x: 0, y: 0, w: 0.09, h: H, fill: { color: ACC } }); // 시그니처 수직 바
  }
  if (!opts.noFooter) {
    s.addText(FOOTER, { x: ML, y: 7.05, w: 5.5, h: 0.3, fontFace: MF, fontSize: 9, color: GRAY, margin: 0, charSpacing: 2 });
  }
  if (NOTES[pageNo - 1]) s.addNotes(NOTES[pageNo - 1]);
  return s;
}

function kicker(s, txt) {
  s.addText(txt.toLowerCase(), { x: ML, y: 0.55, w: 10.5, h: 0.32, fontFace: MF, fontSize: 11, color: ACC, charSpacing: 3, margin: 0 });
}

function slideTitle(s, txt, size = 28) {
  s.addText(txt, { x: ML, y: 0.92, w: 11.9, h: 0.7, fontFace: TF, fontSize: size, color: INK, margin: 0 });
}

function divider(s, y = 1.78) {
  s.addShape("line", { x: ML, y: y, w: MR - ML, h: 0, line: { color: LINE, width: 1 } });
}

/** 도판 캡션 + URL(그대로 표기, 하이퍼링크). 캡션 높이 0.72 — 아래 요소와 겹침 주의 */
function caption(s, txt, x, y, w, url) {
  if (url) {
    s.addText([
      { text: txt, options: { color: GRAY, breakLine: true } },
      { text: url, options: { color: ACC, hyperlink: { url: url, tooltip: "원문 열기" } } },
    ], { x, y, w, h: 0.72, fontFace: MF, fontSize: 8.5, margin: 0, charSpacing: 1, valign: "top" });
  } else {
    s.addText(txt, { x, y, w, h: 0.55, fontFace: MF, fontSize: 8.5, color: GRAY, margin: 0, charSpacing: 1 });
  }
}

/** 1px 프레임 도판. ratio = 원본 w/h — 반드시 실측값 사용 */
function framedImage(s, path, x, y, w, ratio) {
  const h = w / ratio;
  s.addImage({ path, x, y, w, h });
  s.addShape("rect", { x: x - 0.03, y: y - 0.03, w: w + 0.06, h: h + 0.06, fill: { type: "none" }, line: { color: LINE, width: 1 } });
  return h;
}

/** 섹션 간지 — 반전면(코발트 블루 풀 블리드 + 흰색/라이트 블루 타이포) */
function sectionCover(num, titleTxt, subTxt, engTxt) {
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  s.addText(num, { x: ML, y: 1.1, w: 5, h: 2.2, fontFace: DF, fontSize: 120, color: "FFFFFF", margin: 0 });
  s.addShape("line", { x: ML, y: 3.65, w: 4.2, h: 0, line: { color: "FFFFFF", width: 2 } });
  s.addText(titleTxt, { x: ML, y: 3.95, w: 11.5, h: 1.0, fontFace: TF, fontSize: 38, color: "FFFFFF", margin: 0 });
  s.addText(engTxt.toLowerCase(), { x: ML, y: 5.05, w: 11, h: 0.35, fontFace: MF, fontSize: 12, color: INV, charSpacing: 3, margin: 0 });
  s.addText(subTxt, { x: ML, y: 5.55, w: 9.5, h: 0.9, fontFace: BF, fontSize: 14, color: INV, margin: 0 });
  return s;
}

/** 마무리 장표 — 간지 디자인, 큰 번호 없음. "감사합니다"는 간지 제목과 같은 38pt(더 키우지 않음) */
function closingCover(deckTitle, titleTxt = "감사합니다", engTxt = "thank you · q&a") {
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  s.addShape("line", { x: ML, y: 3.65, w: 4.2, h: 0, line: { color: "FFFFFF", width: 2 } });
  s.addText(titleTxt, { x: ML, y: 3.95, w: 11.5, h: 1.0, fontFace: TF, fontSize: 38, color: "FFFFFF", margin: 0 });
  s.addText(engTxt.toLowerCase(), { x: ML, y: 5.05, w: 11, h: 0.35, fontFace: MF, fontSize: 12, color: INV, charSpacing: 3, margin: 0 });
  s.addText(deckTitle, { x: ML, y: 5.55, w: 10.2, h: 0.9, fontFace: BF, fontSize: 14, color: INV, margin: 0, valign: "top" });
  return s;
}

/** 대시(–) 불릿 리스트 */
function bodyList(s, items, x, y, w, opts = {}) {
  const arr = items.map((t) => ({
    text: t,
    options: { bullet: { code: "2013", indent: 14 }, breakLine: true, paraSpaceAfter: opts.gap == null ? 8 : opts.gap, color: INK, fontSize: opts.size || 13, fontFace: BF },
  }));
  s.addText(arr, { x, y, w, h: opts.h || 3, margin: 0, valign: "top", align: "left" });
}

function label(s, txt, x, y, w, opts = {}) {
  s.addText(txt, { x, y, w, h: 0.38, fontFace: LF, fontSize: opts.size || 15, color: opts.color || INK, margin: 0 });
}

/** 수식/코드 박스 (전폭). 가변폭 폰트이므로 공백으로 열을 맞추지 않는다 */
function formulaBox(s, txt, y, hBox = 1.0, size = 18) {
  s.addShape("rect", { x: ML, y, w: 11.88, h: hBox, fill: { color: SOFT }, line: { color: LINE, width: 1 } });
  s.addText(txt, { x: 1.05, y: y + hBox / 2 - 0.25, w: 11.3, h: 0.5, fontFace: LF, fontSize: size, color: INK, margin: 0 });
}

/** 통계 콜아웃: 큰 숫자 + 설명, 세로 스택 */
function statCallout(s, stats, x, y) {
  stats.forEach((t) => {
    s.addText(t[0], { x, y, w: 2.3, h: 0.75, fontFace: TF, fontSize: 32, color: ACC, margin: 0 });
    s.addText(t[1], { x: x + 2.4, y: y + 0.16, w: 3.4, h: 0.6, fontFace: BF, fontSize: 11.5, color: INK, margin: 0 });
    y += 0.95;
  });
}

/** 플랫 아이콘 (코발트 블루 모노라인 PNG, 배경 없음). SKILL.md의 make_icons.py로 생성 */
function icon(s, name, x, y, size) {
  const sz = size || 0.34;
  s.addImage({ path: "icons/" + name + ".png", x, y, w: sz, h: sz });
}

/** 카드: 순번 + 우상단 아이콘 + 제목 + 설명 */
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

/* =================================================================
 * 예시 슬라이드 — 아래 블록을 실제 콘텐츠로 교체
 * ================================================================= */

/* 1. 타이틀 — 반전면. 킥커·키워드 라인에 연도·월을 넣지 않는다 */
{
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  s.addText("topic · category · context", { x: ML, y: 0.85, w: 10, h: 0.35, fontFace: MF, fontSize: 12, color: INV, charSpacing: 3, margin: 0 });
  s.addText("한글 대제목", { x: ML, y: 1.55, w: 12.2, h: 1.7, fontFace: DF, fontSize: 80, color: "FFFFFF", margin: 0 });
  s.addText("English Subtitle", { x: ML, y: 3.3, w: 11.9, h: 0.9, fontFace: SF, fontSize: 38, color: INV, margin: 0 });
  s.addShape("line", { x: ML, y: 4.55, w: MR - ML, h: 0, line: { color: "FFFFFF", width: 1 } });
  s.addText("한 줄 요약 — 이 덱이 다루는 내용", { x: ML, y: 4.8, w: 10.5, h: 0.45, fontFace: BF, fontSize: 17, color: "FFFFFF", margin: 0 });
  s.addText("keyword one · keyword two · keyword three", { x: ML, y: 5.4, w: 11, h: 0.35, fontFace: MF, fontSize: 10.5, color: INV, charSpacing: 2, margin: 0 });
}

/* 2. 섹션 커버 */
sectionCover("01", "장 제목", "이 장에서 다루는 내용을 한두 문장으로 요약합니다.", "section subtitle");

/* 3. 도판 + 우측 불릿 (캡션에 URL) */
{
  const s = base(pres.addSlide());
  kicker(s, "figure slide · author et al. 2020");
  slideTitle(s, "도판 슬라이드 — 이미지와 출처 링크");
  divider(s);
  // const ih = framedImage(s, "fig.png", ML, 2.15, 7.4, 2.957); // ratio = 실측 w/h
  // caption(s, "출처: Author et al. (2020), arXiv:2003.05991, Fig. 1 — 설명", ML, 2.15 + ih + 0.15, 7.4, "https://arxiv.org/abs/2003.05991");
  bodyList(s, ["핵심 포인트 1", "핵심 포인트 2", "핵심 포인트 3"], 8.55, 2.2, 4.0, { size: 12.5, gap: 12 });
}

/* 4. 수식 + 2열 */
{
  const s = base(pres.addSlide());
  kicker(s, "formulation");
  slideTitle(s, "수식 슬라이드 — 핵심 정식화");
  divider(s);
  formulaBox(s, "argmin E,D   L( x , D(E(x)) )", 2.15);
  label(s, "왼쪽 소제목", ML, 3.45, 5.6);
  bodyList(s, ["항목 1", "항목 2"], ML, 3.97, 5.7);
  label(s, "오른쪽 소제목", 7.0, 3.45, 5.6);
  bodyList(s, ["항목 1", "항목 2"], 7.0, 3.97, 5.7);
}

/* 5. 통계 콜아웃 */
{
  const s = base(pres.addSlide());
  kicker(s, "key numbers");
  slideTitle(s, "숫자로 보는 핵심");
  divider(s);
  statCallout(s, [["75%", "설명 문구"], ["85.0%", "설명 문구"], ["+19%p", "설명 문구"]], 6.85, 2.15);
}

/* 6. 참고문헌 (2열, URL 그대로 + 하이퍼링크) */
{
  const s = base(pres.addSlide());
  kicker(s, "references");
  slideTitle(s, "참고문헌");
  divider(s);
  const refs = [["[1] Author et al. (2020). Title. arXiv:2003.05991", "https://arxiv.org/abs/2003.05991"]];
  const arr = [];
  refs.forEach(([t, u]) => {
    arr.push({ text: t, options: { breakLine: true, fontSize: 10, fontFace: MF, color: INK, paraSpaceAfter: 2 } });
    arr.push({ text: u, options: { breakLine: true, fontSize: 9, fontFace: MF, color: ACC, hyperlink: { url: u, tooltip: "원문 열기" }, paraSpaceAfter: 10 } });
  });
  s.addText(arr, { x: ML, y: 2.15, w: 5.85, h: 4.5, margin: 0, valign: "top" });
}

/* 7. 마무리 — 덱의 맨 마지막 장. 참고문헌 바로 뒤에 둔다 */
closingCover("덱 제목");

pres.writeFile({ fileName: "deck.pptx" }).then(() => console.log("done, slides:", pageNo));
