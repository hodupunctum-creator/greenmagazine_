import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const articles = path.join(root, 'articles');
const badge = {
  'beesion.html': '기술 직감', 'table.html': '식탁 실감',
  'rice-cake.html': '그 맛의 비하인드', 'beauty.html': '트렌드 × 그린',
  'strawberry.html': '취향 저격 품종 찾기', 'healing.html': '치유농장',
  'fact-check.html': '그린 팩트체크', 'tomato.html': '귀농·귀촌 스토리',
  'isak.html': 'AI 이삭이, 이달의 영농 키워드',
  'agri-tech.html': '전지적 농업기술 시점'
};

for (const name of fs.readdirSync(articles).filter(n => n.endsWith('.html'))) {
  const file = path.join(articles, name);
  let html = fs.readFileSync(file, 'utf8');
  if (badge[name]) {
    html = html.replace(/<p class="category">[\s\S]*?<\/p>/, `<p class="category">${badge[name]}</p>`);
    html = html.replace(/<p class="story-kicker">[\s\S]*?<\/p>/, `<p class="story-kicker">${badge[name]}</p>`);
  }
  if (name === 'baseball.html' && !html.includes('unified-baseball-hero')) {
    const start = html.indexOf('<header class="hero baseball-field-hero">');
    const end = html.indexOf('</header>', start) + '</header>'.length;
    if (start < 0 || end < 0) throw new Error('Missing baseball hero');
    html = html.slice(0, start) + `<header class="hero unified-baseball-hero"><div class="hero-inner"><div class="hero-copy"><p class="category">직관은 핑계고!</p><p class="kicker">개막 전에 짜 두는</p><h1>야구 푸드 &amp;<br>로컬투어 리스트</h1><p class="hero-lead">야구장마다 다른 맛, 경기가 끝난 뒤 이어지는 지역의 즐거움까지 함께 둘러봅니다.</p></div><div class="hero-art"><img class="hero-photo" src="../media/baseball-feature.webp" alt="야구장 일러스트와 지역 야구 푸드" fetchpriority="high"></div></div></header>` + html.slice(end);
  }
  if (name === 'farm.html') {
    html = html.replace('<p class="section-chip">Feel the Green · 농가 체감</p>', '<p class="section-chip">농가 체감</p>');
    const start = html.indexOf('<figure class="portrait">');
    const end = html.indexOf('</figure>', start) + '</figure>'.length;
    if (start >= 0 && end > start && !html.includes('<div class="head-frame">')) {
      const figure = html.slice(start, end);
      html = html.slice(0, start) + html.slice(end);
      const mastEnd = html.indexOf('</header>', html.indexOf('<header class="mast">'));
      html = html.slice(0, mastEnd) + `<div class="head-frame">${figure}</div>` + html.slice(mastEnd);
    }
  }
  if (!html.includes('font-paperlogy.css')) html = html.replace('</head>', '<link rel="stylesheet" href="../font-paperlogy.css?v=1215-1"></head>');
  if (!html.includes('reader-display.css')) html = html.replace('</head>', '<link rel="stylesheet" href="reader-display.css?v=1215-1"></head>');
  fs.writeFileSync(file, html);
}
const index = path.join(root, 'index.html');
let html = fs.readFileSync(index, 'utf8');
if (!html.includes('font-paperlogy.css')) html = html.replace('</head>', '<link rel="stylesheet" href="font-paperlogy.css?v=1215-1"></head>');
fs.writeFileSync(index, html);
console.log('Unified article badges, featured frames and Paperlogy links');
