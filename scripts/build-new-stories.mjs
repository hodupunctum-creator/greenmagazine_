import fs from 'node:fs';
import path from 'node:path';

const articles = path.resolve('dist/articles');
const reference = fs.readFileSync(path.join(articles, 'agri-tech.html'), 'utf8');
const headerStart = reference.indexOf('<header class="masthead"');
const headerEnd = reference.indexOf('</header>', headerStart) + '</header>'.length;
const footerStart = reference.indexOf('<footer class="footer">');
const footerEnd = reference.lastIndexOf('</body>');
const header = reference.slice(headerStart, headerEnd);
const footer = reference.slice(footerStart, footerEnd);

function page(title, description, body) {
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${description}"><title>${title} | 그린매거진</title><link rel="preload" href="../fonts/PretendardVariable.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="../style.css?v=1215-enjoyspace"><link rel="stylesheet" href="new-stories.css?v=1"><link rel="stylesheet" href="article-headers.css?v=1215-5"><link rel="stylesheet" href="../font-paperlogy.css?v=1215-1"><link rel="stylesheet" href="reader-display.css?v=1215-1"><script src="farm-shell.js?v=1215-newstories" defer></script></head><body id="top"><a class="skip" href="#content">본문 바로가기</a>${header}<main id="content" class="story-page">${body}</main>${footer}</body></html>`;
}

const related = (cards) => `<section class="story-related" aria-label="함께 읽으면 좋은 이야기"><h2>함께 읽으면 좋은 이야기</h2><div class="story-related-grid">${cards.map(c => `<a href="${c.href}"><img src="${c.image}" alt="" loading="lazy"><span>${c.category}</span><strong>${c.title}</strong></a>`).join('')}</div></section>`;

const isak = `
<header class="story-hero story-hero--isak"><div class="story-hero-inner"><div class="story-hero-copy"><p class="story-kicker">AI 이삭이, 이달의 영농 키워드</p><h1>봄농사를 준비하는 2월,<br>AI 이삭이와 살펴보는 영농 이슈</h1><p>고추 파종부터 겨울 딸기의 생육, 시설하우스 병해충 관리까지. AI 영농 도우미 이삭이와 함께 이번 달 농업 현장을 살펴봅니다.</p></div><div class="story-hero-art"><img src="../media/isak-phone-2027.png" alt="AI 이삭이 영농 브리핑을 보여주는 휴대전화와 세 가지 이슈 카드" fetchpriority="high"></div></div></header>
<div class="story-main"><p class="story-lead">봄농사를 앞둔 2월, 고추 모종을 준비하는 농가와 겨울 딸기를 수확하는 농가는 온도와 햇빛을 세심하게 살핍니다. 시설하우스의 습도와 병해충도 놓칠 수 없습니다. 이삭이가 짚어 주는 세 가지 영농 이슈를 웹에서 차례로 읽어보세요.</p>
<section class="story-section" id="isak-issues"><div class="story-section-head"><span>FEBRUARY 2027</span><h2>AI 이삭이의 2월 영농 브리핑</h2></div><div class="story-grid"><article class="story-issue"><span>ISSUE 01 · 파종</span><h3>고추 농사의 첫 단추,<br>파종 시기부터 챙기세요!</h3><p>노지재배용 고추를 파종하는 시기입니다. 고추는 모종을 기르는 기간이 긴 작물로, 재배 방식과 지역에 따라 파종 시기를 달리해야 합니다. 파종 뒤에는 발아에 알맞은 온도와 수분을 유지하고 저온과 과습을 피해야 합니다.</p><ul><li>재배 지역·품종·아주심기 예정일을 고려해 파종 시기를 정하세요.</li><li>발아 적온인 25~30℃를 유지하세요.</li><li>상토의 수분과 환기·보온 상태를 함께 점검하세요.</li></ul></article><article class="story-issue"><span>ISSUE 02 · 겨울 딸기</span><h3>수확철 겨울 딸기,<br>온도와 햇빛이 중요해요!</h3><p>겨울은 시설재배 딸기의 본격적인 수확철입니다. 추위와 부족한 햇빛은 꽃과 열매의 생육을 늦추고 수정 불량으로 이어질 수 있습니다. 시설 내부 온도와 일조량, 수정 벌의 활동 상태까지 살펴야 합니다.</p><ul><li>낮에는 23~25℃, 밤에는 5~8℃를 유지하세요.</li><li>온실 피복재를 깨끗하게 관리해 햇빛을 확보하세요.</li><li>저온기에 벌의 활동 상태와 열매 모양을 확인하세요.</li></ul></article><article class="story-issue"><span>ISSUE 03 · 병해충 관리</span><h3>겨울철 딸기,<br>잿빛곰팡이병을 조심하세요!</h3><p>시설하우스는 환기가 부족하면 습도가 높아지기 쉽습니다. 서늘하고 습한 환경에서는 딸기의 잿빛곰팡이병에 주의해야 합니다. 병든 잎과 꽃, 열매를 일찍 발견하고 물기가 오래 남지 않도록 관리하는 것이 중요합니다.</p><ul><li>환기와 공기순환팬으로 습도·결로를 관리하세요.</li><li>병든 부위는 발견 즉시 제거하고 시설 밖으로 치우세요.</li><li>물이 잎과 열매에 직접 닿지 않도록 관수·배수를 점검하세요.</li></ul></article></div></section>
${related([{href:'rice-cake.html',image:'../media/rice-cake-wide.png',category:'그 맛의 비하인드',title:'굳지 않는 떡의 비밀'},{href:'market-science.html',image:'visuals/market-illustration-1215.png',category:'일상 속 숨은 농업과학 찾기',title:'설 시장 속 농업과학을 찾아라!'}])}</div>`;

const farmer = `
<header class="story-hero story-hero--farmer"><div class="story-hero-inner"><div class="story-hero-copy"><p class="story-kicker">귀농·귀촌 스토리</p><h1>친구 따라 귀농한<br>MZ 여성농부의<br>토마토 판로 개척기</h1><p>농장에서 배우고, 온라인에서 직접 판다. 고교 동창 고우나·채은 씨가 함께 만들어 가는 토마토 농장의 이야기.</p></div><div class="story-hero-art"><img src="../media/tomato-farmer-2027.png" alt="토마토 농장에서 수확한 토마토 바구니를 든 여성농부" fetchpriority="high"></div></div></header>
<div class="story-main"><p class="story-lead">캠핑장에서 토마토 꼬치를 굽고, 토마토 달걀볶음과 샌드위치를 만드는 두 사람. 어느 또래 친구들의 일상처럼 보이지만, 영상 속 토마토는 이들이 직접 재배한 농산물이다. 1995년생 고교 동창 고우나·채은 씨는 영농 기술을 배우는 한편 SNS 콘텐츠와 온라인 직거래를 활용해 새로운 판로를 개척하고 있다.</p>
<section class="story-section story-prose"><div class="story-section-head"><span>01 · FARM</span><h2>고교 동창에서 농업 동반자로</h2></div><p>두 친구가 농업 동반자가 된 배경에는 채은 씨 가족이 운영해 온 흑대추방울토마토 농장이 있다. PC방과 치킨집을 운영하며 자영업의 가능성과 한계를 경험했던 고우나 씨는 처음부터 농지를 구입하기보다 친구 가족의 농장에서 현장 경험을 쌓는 길을 택했다.</p><p>채은 씨의 부모는 두 사람에게 든든한 영농 스승이다. 영양액 배합과 액체 농도 조절, 곁순 제거처럼 오랜 경험이 필요한 재배 기술을 하나씩 전수하고 있다. 두 친구는 재배와 수확을 직접 경험하며 농업의 기본기를 쌓는다.</p><p>수확기에는 약 5,000평 규모의 하우스에서 일주일에 1톤가량의 토마토를 다룬다. 잘 익은 열매를 골라 수확하고, 크기와 상태에 따라 선별한 뒤 포장하는 과정까지 함께한다.</p></section>
<div class="story-quote">“생산부터 홍보, 판매까지<br>우리 방식으로 농업에 도전합니다.”</div>
<section class="story-section story-prose"><div class="story-section-head"><span>02 · MARKET</span><h2>자체 브랜드와 디지털 직거래로 넓히는 판로</h2></div><p>두 친구가 가장 먼저 새로운 방식을 시도한 분야는 농산물 판매다. 두 사람의 이름을 딴 ‘채고농장’이라는 브랜드를 만들고, 농장 로고를 넣은 용기와 포장재를 직접 준비했다. 소비자에게 토마토뿐 아니라 이를 생산한 농장의 이름도 알리기 위해서다.</p><p>기존 공판장 중심의 판매 방식에 온라인 직거래도 더했다. 스마트스토어와 인스타그램 DM으로 주문을 받고, 당근마켓을 활용해 지역 소비자와 직접 거래한다. 직접 배송하는 수고가 따르지만 중간 유통비를 줄이고 소비자의 반응과 재구매 여부를 확인할 수 있다.</p><p>판매 방식이 다양해지면서 농장 운영에도 새로운 기준이 생겼다. 온라인 판매 수익은 분명한 기준에 따라 나눈다. 친구와 가족이 함께하는 농사인 만큼 각자의 역할과 수익 배분 기준을 세워 안정적인 협업을 이어가려 한다.</p></section>
<div class="story-feature"><img src="visuals/tomatoes.webp" alt="농장에서 수확한 흑대추방울토마토" loading="lazy"><div><h2>고우나·채은 씨의<br>‘채고농장’ 살펴보기</h2><p>부모 세대에게 현장 기술을 배우고, 두 친구는 직접 만든 콘텐츠와 온라인 판매로 새로운 고객을 만납니다.</p><div class="story-farm-facts"><div><strong>주요 작목</strong><span>흑대추방울토마토</span></div><div><strong>재배 규모</strong><span>하우스 7동 · 약 5,000평</span></div><div><strong>판매 채널</strong><span>스마트스토어 · SNS · 지역 직거래</span></div></div></div></div>
${related([{href:'healing.html',image:'visuals/flower-harvest.webp',category:'치유농장',title:'겨울에도 꽃차가 피어나는 치유농장 온유원'},{href:'fact-check.html',image:'visuals/fact-hero.webp',category:'그린 팩트체크',title:'올봄 농산물 값 폭등할까?'}])}</div>`;

fs.writeFileSync(path.join(articles, 'isak.html'), page('AI 이삭이와 살펴보는 2월 영농 이슈', '봄농사를 준비하는 2월, AI 이삭이와 함께 고추 파종·겨울 딸기·병해충 관리 이슈를 살펴봅니다.', isak));
fs.writeFileSync(path.join(articles, 'tomato.html'), page('친구 따라 귀농한 MZ 여성농부의 토마토 판로 개척기', '고우나·채은 씨가 함께 만드는 토마토 농장과 온라인 직거래 이야기.', farmer));
