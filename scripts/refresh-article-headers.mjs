import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('dist/articles');
const leads = {
  'beesion.html': '벌통 속 작은 해충을 AI가 찾아냅니다. 꿀벌응애를 30초 만에 살피는 김수배 연구사의 이야기를 만나보세요.',
  'table.html': '딸기 한 팩이 식탁에 오르기까지, 꿀벌은 어떤 일을 할까요? 꽃가루받이와 장바구니 물가의 관계를 살펴봅니다.',
  'rice-cake.html': 'MZ 세대가 줄을 서서 찾는 떡. 굳지 않는 떡 기술이 오래된 간식에 새로운 맛을 더했습니다.',
  'beauty.html': '먹고 마시며 아름다움을 가꾸는 시대. 농산물이 이너뷰티로 변신하는 장면을 소개합니다.',
  'strawberry.html': '맛과 식감, 먹는 순간까지. 여섯 가지 질문을 따라 나에게 어울리는 우리 딸기 품종을 찾아보세요.',
  'healing.html': '겨울에도 꽃차가 피어나는 서릿골 꽃 정원. 온유원이 건네는 치유의 시간을 따라갑니다.',
  'fact-check.html': '겨울 날씨가 농산물 가격에 미치는 영향을 짚어봅니다. 봄 장바구니를 둘러싼 걱정을 숫자로 확인해 보세요.'
};
const pages = [...Object.keys(leads), 'baseball.html', 'farm.html', 'agri-tech.html', 'isak.html', 'tomato.html'];
for (const name of pages) {
  const filename = path.join(dir, name);
  let html = fs.readFileSync(filename, 'utf8');
  if (!html.includes('article-headers.css')) {
    html = html.replace('</head>', '<link rel="stylesheet" href="article-headers.css?v=1215-5"></head>');
  }
  const lead = leads[name];
  if (lead && !html.includes('class="hero-lead"')) {
    const start = html.indexOf('<div class="hero-copy">');
    const end = html.indexOf('</div>', start);
    if (start < 0 || end < 0) throw new Error(`Missing hero copy: ${name}`);
    html = html.slice(0, end) + `<p class="hero-lead">${lead}</p>` + html.slice(end);
  }
  if (name === 'baseball.html' && !html.includes('class="hero-lead"')) {
    html = html.replace('야구 푸드<br>&amp; 로컬투어 리스트</h1>', '야구 푸드<br>&amp; 로컬투어 리스트</h1><p class="hero-lead">야구장마다 다른 맛, 경기가 끝난 뒤 이어지는 지역의 즐거움까지 함께 둘러봅니다.</p>');
  }
  if (name === 'farm.html') {
    if (!html.includes('class="section-chip"')) html = html.replace('<div class="head-inner"><div class="folio">', '<div class="head-inner"><p class="section-chip">Feel the Green · 농가 체감</p><div class="folio">');
    if (!html.includes('class="header-lead"')) html = html.replace(/<\/div><\/header>(\s*<figure class="portrait">)/, '<p class="header-lead">양봉농가 이종윤 대표가 말하는 현장의 변화. AI 비전이 벌통의 건강 상태를 빠르게 살피는 방법을 들어봅니다.</p></div></header>$1');
  }
  fs.writeFileSync(filename, html);
}
console.log(`Updated ${pages.length} article headers`);
