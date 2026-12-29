/**
 * Swiss Modern Blue — 예시 덱 (오토인코더 표현 학습 리뷰, 9슬라이드)
 * 디자인 유형 전시용: 표지·목차·간지·카드그리드·수식·비교표·통계+막대·타임라인·참고문헌
 */
const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";

const INK = "111111", ACC = "0047AB", GRAY = "888888", LINE = "DDDDDD", SOFT = "F5F7FA";
const INV = "C9DCF5";
// 페이퍼로지 한 가족, 굵기로 위계. 굵기마다 별도 패밀리라 bold: true를 쓰지 않는다
const DF = "Paperlogy 8 ExtraBold"; // 표지 대제목·간지 큰 번호
const TF = "Paperlogy 7 Bold";      // 슬라이드 제목·간지 제목·통계 숫자
const LF = "Paperlogy 6 SemiBold";  // 소제목·카드 제목·표 헤더·수식·결론 문장
const MF = "Paperlogy 5 Medium";    // 킥커·캡션·푸터·순번·URL
const BF = "Paperlogy 4 Regular";   // 본문
const SF = "Paperlogy 3 Light";     // 표지 영문 부제
const H = 7.5, ML = 0.75, MR = 12.63;
const FOOTER = "autoencoder — a paper-based review";

const NOTES = [
  "안녕하세요. 오늘은 오토인코더가 데이터의 잠재 구조를 어떻게 학습하는지 아홉 장으로 살펴봅니다. 오토인코더는 입력을 저차원으로 압축했다가 다시 복원하면서 핵심 특징만 남기는 신경망입니다. 발표는 기초 개념, 학습 목표, 모델 변형, 성능, 연구 과정 순으로 진행합니다. 전체 소요 시간은 약 15분입니다. 각 장의 수식과 비교표는 뒤에서 하나씩 풀어 설명합니다. 먼저 전체 그림부터 함께 보겠습니다.",
  "목차입니다. 1장은 인코더와 디코더, 잠재 공간의 기초 개념을 다룹니다. 2장은 복원 오차와 정규화로 이뤄진 학습 목표를 수식으로 정리합니다. 3장은 잡음 제거, 변분, 마스킹으로 확장된 변형 모델을 비교합니다. 4장은 차원 축소와 사전학습에서의 성능을 수치로 봅니다. 5장은 2006년부터 이어진 연구 과정을 정리합니다. 오른쪽 숫자는 해당 내용이 나오는 슬라이드 번호입니다.",
  "1장 기초 개념입니다. 오토인코더의 핵심은 병목 구조입니다. 인코더가 입력을 잠재 벡터로 압축하고, 디코더가 그 벡터만으로 입력을 복원합니다. 중간 차원을 좁게 두면 모델은 어쩔 수 없이 데이터의 핵심 특징만 남기게 됩니다. 이 구조 덕분에 레이블 없이도 데이터의 표현을 학습할 수 있습니다. 다음 장에서 각 구성 요소를 나눠 보겠습니다.",
  "오토인코더의 구성 요소를 여섯 가지로 나눴습니다. 인코더는 입력을 저차원 잠재 벡터로 압축합니다. 잠재 공간은 데이터의 압축된 표현이 놓이는 곳입니다. 디코더는 그 벡터에서 입력을 되살립니다. 복원 오차는 입력과 출력의 차이를 재는 학습 신호입니다. 병목 구조는 차원 제약으로 핵심 특징을 강제합니다. 정규화는 과적합을 억제하고 표현을 다듬습니다. 이 여섯 요소가 맞물려 하나의 학습 루프를 이룹니다.",
  "학습 목표를 수식으로 정리합니다. 기본 오토인코더는 입력과 복원값의 차이, 즉 복원 손실을 최소화합니다. 위 식은 인코더와 디코더를 함께 최적화해 재구성 오차를 줄이는 형태입니다. 변분 오토인코더는 여기에 잠재 분포에 대한 제약을 더합니다. 아래 식의 첫 항은 복원 가능도, 둘째 항은 사전 분포와의 KL 거리입니다. 복원과 정규화의 균형이 표현의 품질을 좌우합니다.",
  "대표 변형 네 가지를 비교합니다. 기본 오토인코더는 원본을 그대로 복원해 차원 축소에 쓰입니다. 잡음 제거 오토인코더는 잡음이 섞인 입력에서 원본을 복원하며 더 강건한 표현을 얻습니다. 변분 오토인코더는 하한을 최대화해 새 표본을 생성할 수 있습니다. 마스킹 오토인코더는 가려진 패치를 복원하며 비전 사전학습에 쓰입니다. 입력과 목표의 설계가 모델의 쓰임을 가릅니다.",
  "성능을 수치로 봅니다. 왼쪽 막대는 입력 차원이 잠재 차원으로 줄어드는 과정을 보여 줍니다. 7백여 차원의 입력이 수십 차원까지 압축됩니다. 오른쪽 숫자는 대표적인 압축률과 차원 축소 결과입니다. 2006년 힌턴의 실험은 784차원 이미지를 30차원으로 압축하고도 구조를 보존했습니다. 적은 차원으로도 원본의 핵심이 유지된다는 점이 표현 학습의 근거입니다.",
  "연구 과정을 정리합니다. 2006년 힌턴과 살라쿠트디노프가 딥 오토인코더로 차원 축소를 보였습니다. 2008년 뱅상 팀이 잡음 제거 오토인코더를 제안했습니다. 2013년 킹마와 웰링이 변분 추론을 결합한 VAE를 발표했습니다. 2020년 뱅크 팀이 전체 계보를 정리한 리뷰를 냈습니다. 2021년 허 팀의 마스킹 오토인코더는 비전 사전학습의 표준이 되었습니다. 표현 학습의 축이 압축에서 생성과 사전학습으로 옮겨 온 과정입니다.",
  "참고문헌입니다. 각 항목의 주소를 클릭하면 원문으로 이동합니다. 오늘 다룬 수식과 수치는 아래 논문들에 근거합니다. 특히 뱅크 팀의 2020년 리뷰는 전체 개념을 한 번에 정리하기 좋습니다. 질문은 지금 받겠습니다. 끝까지 들어 주셔서 감사합니다.",
];
let pageNo = 0;

function base(s, opts = {}) {
  pageNo++;
  s.background = { color: opts.inverted ? ACC : "FFFFFF" };
  if (!opts.inverted) s.addShape("rect", { x: 0, y: 0, w: 0.09, h: H, fill: { color: ACC } });
  if (!opts.noFooter) s.addText(FOOTER, { x: ML, y: 7.05, w: 6.5, h: 0.3, fontFace: MF, fontSize: 9, color: GRAY, margin: 0, charSpacing: 2 });
  if (NOTES[pageNo - 1]) s.addNotes(NOTES[pageNo - 1]);
  return s;
}
function kicker(s, txt) { s.addText(txt.toLowerCase(), { x: ML, y: 0.55, w: 11.5, h: 0.32, fontFace: MF, fontSize: 11, color: ACC, charSpacing: 3, margin: 0 }); }
function slideTitle(s, txt, size = 28) { s.addText(txt, { x: ML, y: 0.92, w: 11.9, h: 0.7, fontFace: TF, fontSize: size, color: INK, margin: 0 }); }
function divider(s, y = 1.78) { s.addShape("line", { x: ML, y, w: MR - ML, h: 0, line: { color: LINE, width: 1 } }); }
function sectionCover(num, titleTxt, subTxt, engTxt) {
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  s.addText(num, { x: ML, y: 1.1, w: 5, h: 2.2, fontFace: DF, fontSize: 120, color: "FFFFFF", margin: 0 });
  s.addShape("line", { x: ML, y: 3.65, w: 4.2, h: 0, line: { color: "FFFFFF", width: 2 } });
  s.addText(titleTxt, { x: ML, y: 3.95, w: 11.5, h: 1.0, fontFace: TF, fontSize: 38, color: "FFFFFF", margin: 0 });
  s.addText(engTxt.toLowerCase(), { x: ML, y: 5.05, w: 11, h: 0.35, fontFace: MF, fontSize: 12, color: INV, charSpacing: 3, margin: 0 });
  s.addText(subTxt, { x: ML, y: 5.55, w: 9.8, h: 0.9, fontFace: BF, fontSize: 14, color: INV, margin: 0 });
  return s;
}
function bodyList(s, items, x, y, w, opts = {}) {
  const arr = items.map((t) => ({ text: t, options: { bullet: { code: "2013", indent: 14 }, breakLine: true, paraSpaceAfter: opts.gap == null ? 8 : opts.gap, color: INK, fontSize: opts.size || 13, fontFace: BF } }));
  s.addText(arr, { x, y, w, h: opts.h || 3, margin: 0, valign: "top", align: "left" });
}
function label(s, txt, x, y, w, opts = {}) { s.addText(txt, { x, y, w, h: 0.38, fontFace: LF, fontSize: opts.size || 15, color: opts.color || INK, margin: 0 }); }
function formulaBox(s, txt, y, hBox = 1.0, size = 18) {
  s.addShape("rect", { x: ML, y, w: 11.88, h: hBox, fill: { color: SOFT }, line: { color: LINE, width: 1 } });
  s.addText(txt, { x: 1.05, y: y + hBox / 2 - 0.25, w: 11.3, h: 0.5, fontFace: LF, fontSize: size, color: INK, margin: 0 });
}
function statCallout(s, stats, x, y) {
  stats.forEach((t) => {
    s.addText(t[0], { x, y, w: 2.5, h: 0.75, fontFace: TF, fontSize: 32, color: ACC, margin: 0 });
    s.addText(t[1], { x: x + 2.55, y: y + 0.18, w: 3.4, h: 0.6, fontFace: BF, fontSize: 11.5, color: INK, margin: 0 });
    y += 1.0;
  });
}
function icon(s, name, x, y, size) { s.addImage({ path: "icons/" + name + ".png", x, y, w: size || 0.34, h: size || 0.34 }); }
function card(s, num, titleTxt, descTxt, x, y, w, h, iconName) {
  s.addShape("rect", { x, y, w, h, fill: { color: SOFT }, line: { color: LINE, width: 1 } });
  s.addText(num, { x: x + 0.18, y: y + 0.14, w: 1, h: 0.28, fontFace: MF, fontSize: 10.5, color: ACC, charSpacing: 2, margin: 0 });
  if (iconName) icon(s, iconName, x + w - 0.52, y + 0.16, 0.32);
  s.addText(titleTxt, { x: x + 0.18, y: y + 0.44, w: w - 0.36, h: 0.34, fontFace: LF, fontSize: 14, color: INK, margin: 0 });
  s.addText(descTxt, { x: x + 0.18, y: y + 0.8, w: w - 0.36, h: h - 0.95, fontFace: BF, fontSize: 10.5, color: GRAY, margin: 0, valign: "top" });
}

/* 1. 타이틀 — 반전면 (날짜 없음) */
{
  const s = base(pres.addSlide(), { noFooter: true, inverted: true });
  s.addText("representation learning · deep learning · review", { x: ML, y: 0.85, w: 11.5, h: 0.35, fontFace: MF, fontSize: 12, color: INV, charSpacing: 3, margin: 0 });
  s.addText("오토인코더 표현 학습", { x: ML, y: 1.55, w: 12.2, h: 1.7, fontFace: DF, fontSize: 80, color: "FFFFFF", margin: 0 });
  s.addText("Autoencoders for Representation Learning", { x: ML, y: 3.35, w: 11.9, h: 0.9, fontFace: SF, fontSize: 34, color: INV, margin: 0 });
  s.addShape("line", { x: ML, y: 4.55, w: MR - ML, h: 0, line: { color: "FFFFFF", width: 1 } });
  s.addText("압축과 복원으로 데이터의 잠재 구조를 학습하는 신경망 리뷰", { x: ML, y: 4.8, w: 11.5, h: 0.45, fontFace: BF, fontSize: 17, color: "FFFFFF", margin: 0 });
  s.addText("encoder · latent space · reconstruction", { x: ML, y: 5.4, w: 11, h: 0.35, fontFace: MF, fontSize: 10.5, color: INV, charSpacing: 2, margin: 0 });
}

/* 2. 목차 */
{
  const s = base(pres.addSlide());
  kicker(s, "contents");
  slideTitle(s, "목차");
  divider(s);
  const toc = [
    ["01", "기초 개념", "인코더 · 디코더 · 잠재 공간", "03"],
    ["02", "학습 목표와 손실", "복원 오차와 정규화 항", "05"],
    ["03", "변형과 확장", "잡음 제거 · 변분 · 마스킹", "06"],
    ["04", "성능과 활용", "차원 축소 · 생성 · 사전학습", "07"],
    ["05", "연구 과정", "2006년부터 이어진 전개", "08"],
  ];
  let y = 2.18;
  toc.forEach(([n, t, d, p]) => {
    s.addText(n, { x: ML, y, w: 0.9, h: 0.5, fontFace: TF, fontSize: 24, color: ACC, margin: 0 });
    s.addText(t, { x: ML + 1.0, y: y + 0.02, w: 5.0, h: 0.45, fontFace: LF, fontSize: 17, color: INK, margin: 0 });
    s.addText(d, { x: ML + 1.0, y: y + 0.47, w: 7.5, h: 0.35, fontFace: BF, fontSize: 12, color: GRAY, margin: 0 });
    s.addText("slide " + p, { x: 10.6, y: y + 0.05, w: 2.0, h: 0.4, fontFace: MF, fontSize: 9.5, color: GRAY, align: "right", margin: 0 });
    s.addShape("line", { x: ML, y: y + 0.84, w: MR - ML, h: 0, line: { color: LINE, width: 0.75 } });
    y += 0.95;
  });
}

/* 3. 섹션 커버 01 — 반전면 */
sectionCover("01", "기초 개념", "인코더가 입력을 잠재 벡터로 압축하고, 디코더가 그 벡터만으로 입력을 복원합니다.", "fundamentals");

/* 4. 카드 그리드 (플랫 아이콘) */
{
  const s = base(pres.addSlide());
  kicker(s, "building blocks");
  slideTitle(s, "오토인코더 구성 요소");
  divider(s);
  const cw = 3.76, ch = 1.95, gx = 0.3, gy = 0.35, x0 = ML, y0 = 2.15;
  const cards = [
    ["01", "인코더", "입력을 저차원 잠재 벡터로 압축", "layers"],
    ["02", "잠재 공간", "데이터의 압축된 표현이 놓이는 공간", "grid"],
    ["03", "디코더", "잠재 벡터에서 입력을 복원", "code"],
    ["04", "복원 오차", "입력과 출력의 차이를 재는 학습 신호", "target"],
    ["05", "병목 구조", "차원 제약으로 핵심 특징을 강제", "filter"],
    ["06", "정규화", "과적합 억제와 표현 제어", "sliders"],
  ];
  cards.forEach((c, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    card(s, c[0], c[1], c[2], x0 + col * (cw + gx), y0 + row * (ch + gy), cw, ch, c[3]);
  });
}

/* 5. 수식 슬라이드 */
{
  const s = base(pres.addSlide());
  kicker(s, "formulation");
  slideTitle(s, "학습 목표 — 복원 손실과 정규화");
  divider(s);
  formulaBox(s, "argmin  L(x) = || x - D(E(x)) ||^2        (reconstruction)", 2.15, 0.95, 17);
  formulaBox(s, "L_VAE = E_q[ log p(x|z) ] - KL( q(z|x) || p(z) )   (ELBO)", 3.35, 0.95, 17);
  label(s, "복원 손실 (AE)", ML, 4.7, 5.6, { color: ACC });
  bodyList(s, ["입력과 복원값의 거리를 최소화", "병목 차원이 압축 정도를 결정"], ML, 5.15, 5.6, { size: 12.5 });
  label(s, "변분 하한 (VAE)", 6.95, 4.7, 5.6, { color: ACC });
  bodyList(s, ["복원 가능도와 KL 정규화의 합", "잠재 분포를 사전 분포에 정렬"], 6.95, 5.15, 5.6, { size: 12.5 });
}

/* 6. 비교표 */
{
  const s = base(pres.addSlide());
  kicker(s, "model comparison");
  slideTitle(s, "모델 비교 — AE · DAE · VAE · MAE");
  divider(s);
  const h = (t) => ({ text: t, options: { fill: { color: SOFT }, fontFace: LF, color: INK } });
  const c0 = (t) => ({ text: t, options: { color: ACC, fontFace: LF } });
  const c = (t) => ({ text: t, options: {} });
  const rows = [
    [h("모델"), h("입력"), h("목표"), h("대표 용도")],
    [c0("AE"), c("원본"), c("복원 오차 최소화"), c("차원 축소")],
    [c0("DAE"), c("잡음 섞인 입력"), c("원본 복원"), c("강건한 표현")],
    [c0("VAE"), c("원본"), c("변분 하한 최대화"), c("생성 · 샘플링")],
    [c0("MAE"), c("마스킹된 패치"), c("가려진 부분 복원"), c("비전 사전학습")],
  ];
  s.addTable(rows, { x: ML, y: 2.15, w: 11.88, colW: [2.4, 3.0, 3.68, 2.8], border: { type: "solid", color: LINE, pt: 0.75 }, fontFace: BF, fontSize: 12.5, color: INK, valign: "middle", rowH: 0.62, align: "left" });
  s.addText("입력과 목표를 어떻게 설계하는가가 모델의 쓰임을 가른다.", { x: ML, y: 5.95, w: 11.88, h: 0.4, fontFace: LF, fontSize: 13, color: INK, margin: 0 });
}

/* 7. 통계 콜아웃 + 인포그래픽 막대 */
{
  const s = base(pres.addSlide());
  kicker(s, "key numbers");
  slideTitle(s, "차원 축소 효과");
  divider(s);
  label(s, "입력 → 잠재 차원", ML, 2.2, 5.6, { color: ACC });
  const bars = [["784", 4.8], ["256", 1.57], ["64", 0.39], ["30", 0.18]];
  let by = 2.75;
  bars.forEach(([lab, w]) => {
    s.addShape("rect", { x: ML, y: by, w, h: 0.44, fill: { color: w === 4.8 ? LINE : ACC } });
    s.addText(lab + " dim", { x: ML + w + 0.12, y: by + 0.04, w: 2.0, h: 0.36, fontFace: MF, fontSize: 11, color: INK, margin: 0 });
    by += 0.62;
  });
  s.addShape("line", { x: 6.9, y: 2.2, w: 0, h: 3.9, line: { color: LINE, width: 1 } });
  statCallout(s, [
    ["24.5×", "입력 대비 잠재 벡터 압축률"],
    ["784→30", "MNIST 차원 축소 (Hinton 2006)"],
    ["~0.9", "복원 이미지 구조 유사도(SSIM, 예시)"],
  ], 7.25, 2.35);
}

/* 8. 타임라인 */
{
  const s = base(pres.addSlide());
  kicker(s, "research timeline");
  slideTitle(s, "연구 과정 — 표현 학습의 전개");
  divider(s);
  const tl = [
    ["2006", "Hinton & Salakhutdinov", "딥 오토인코더로 차원 축소", "science.org/doi/10.1126/science.1127647", "https://www.science.org/doi/10.1126/science.1127647"],
    ["2008", "Vincent et al.", "잡음 제거 오토인코더(DAE)", "dl.acm.org/doi/10.1145/1390156.1390294", "https://dl.acm.org/doi/10.1145/1390156.1390294"],
    ["2013", "Kingma & Welling", "변분 추론 결합(VAE)", "arxiv.org/abs/1312.6114", "https://arxiv.org/abs/1312.6114"],
    ["2020", "Bank et al.", "오토인코더 종합 리뷰", "arxiv.org/abs/2003.05991", "https://arxiv.org/abs/2003.05991"],
    ["2021", "He et al.", "마스킹 오토인코더(MAE)", "arxiv.org/abs/2111.06377", "https://arxiv.org/abs/2111.06377"],
  ];
  let y = 2.3;
  tl.forEach(([yr, nm, de, ut, uu]) => {
    s.addText(yr, { x: ML, y, w: 1.1, h: 0.4, fontFace: LF, fontSize: 15, color: ACC, margin: 0 });
    s.addShape("line", { x: ML + 1.25, y: y - 0.05, w: 0, h: 0.55, line: { color: LINE, width: 1 } });
    s.addText(nm, { x: ML + 1.5, y, w: 4.3, h: 0.4, fontFace: LF, fontSize: 14, color: INK, margin: 0 });
    s.addText(de, { x: ML + 5.7, y: y + 0.03, w: 3.2, h: 0.4, fontFace: BF, fontSize: 11.5, color: GRAY, margin: 0 });
    s.addText(ut, { x: 9.0, y: y + 0.05, w: 3.63, h: 0.4, fontFace: MF, fontSize: 8.5, color: ACC, align: "right", margin: 0, hyperlink: { url: uu, tooltip: "원문 열기" } });
    s.addShape("line", { x: ML, y: y + 0.62, w: MR - ML, h: 0, line: { color: LINE, width: 0.75 } });
    y += 0.86;
  });
}

/* 9. 참고문헌 (2열, URL + 하이퍼링크) */
{
  const s = base(pres.addSlide());
  kicker(s, "references");
  slideTitle(s, "참고문헌");
  divider(s);
  const refs = [
    ["[1] Hinton & Salakhutdinov (2006). Reducing the Dimensionality of Data with Neural Networks. Science.", "https://www.science.org/doi/10.1126/science.1127647"],
    ["[2] Vincent et al. (2008). Extracting and Composing Robust Features with Denoising Autoencoders. ICML.", "https://dl.acm.org/doi/10.1145/1390156.1390294"],
    ["[3] Kingma & Welling (2013). Auto-Encoding Variational Bayes. arXiv:1312.6114.", "https://arxiv.org/abs/1312.6114"],
    ["[4] Bank, Koenigstein & Giryes (2020). Autoencoders. arXiv:2003.05991.", "https://arxiv.org/abs/2003.05991"],
    ["[5] He et al. (2021). Masked Autoencoders Are Scalable Vision Learners. arXiv:2111.06377.", "https://arxiv.org/abs/2111.06377"],
  ];
  const col = (items, x) => {
    const arr = [];
    items.forEach(([t, u]) => {
      arr.push({ text: t, options: { breakLine: true, fontSize: 10, fontFace: MF, color: INK, paraSpaceAfter: 2 } });
      arr.push({ text: u, options: { breakLine: true, fontSize: 9, fontFace: MF, color: ACC, hyperlink: { url: u, tooltip: "원문 열기" }, paraSpaceAfter: 12 } });
    });
    s.addText(arr, { x, y: 2.15, w: 5.85, h: 4.6, margin: 0, valign: "top" });
  };
  col(refs.slice(0, 3), ML);
  col(refs.slice(3), 6.9);
}

pres.writeFile({ fileName: "deck.pptx" }).then(() => console.log("done, slides:", pageNo));
