const stories = [
  {
    group: 'feel', navigation: 'feel', layout: 'feel-photo', href: 'articles/beesion.html', category: '기술 직감', title: '꿀벌 해충을 찾는 AI, 비전(BeeSion)',
    lead: '국립농업과학원 김수배 연구사', image: '../articles/visuals/researcher.webp', alt: '비전 장치 옆에 선 김수배 농업연구사',
    body: '벌통을 살피는 새로운 도구는 어떻게 만들어졌을까요? 꿀벌에게 피해를 주는 응애를 AI로 찾아내는 기술, 비전(BeeSion)을 개발한 김수배 연구사를 만납니다.'
  },
  {
    group: 'feel', navigation: 'feel', layout: 'feel-photo', href: 'articles/farm.html', category: '농가 체감', title: '꿀벌 건강검진, 비전으로 30초면 끝!',
    lead: 'BeeSion 실증 양봉농가 이종윤 대표', image: '../articles/visuals/beekeeper.webp', alt: '비전을 사용하는 이종윤 대표',
    body: '양봉 현장에서 새로운 기술을 쓰면 무엇이 달라질까요? BeeSion 실증에 참여한 이종윤 대표의 이야기를 통해 꿀벌을 돌보는 하루를 들여다봅니다.'
  },
  {
    group: 'feel', navigation: 'feel', layout: 'feel-photo', href: 'articles/table.html', category: '식탁 실감', title: '딸기 한 팩이 식탁에 오르기까지',
    lead: '꽃가루받이에서 시작해 식탁으로 이어지는 이야기', image: 'strawberry-harvest.webp', alt: '딸기 온실에서 수확한 딸기 한 상자',
    body: '달콤한 딸기가 열리기까지 농가와 꿀벌은 각각 어떤 일을 할까요? 딸기꽃의 꽃가루받이부터 수확까지, 제철 딸기 한 팩이 식탁에 오르는 길을 따라갑니다.'
  },
  {
    group: 'feature', navigation: 'feel', layout: 'feel-banner', href: 'articles/agri-tech.html', category: '전지적 농업기술 시점', title: '벌통 속 숨은 해충을 찾아라!',
    lead: 'AI 탐정 비전의 특별한 수사', image: 'beesion-detective-poster.png', alt: '전지적 농업기술 시점 콘텐츠 시안',
    body: '벌통 속에 숨은 작은 해충을 찾아 나선 AI 탐정 비전. 꿀벌응애와 이를 찾아내는 농업기술을 살펴봅니다.'
  },
  {
    group: 'meet', navigation: 'meet', category: 'AI 이삭이, 이 달의 영농 키워드', title: '이삭이가 콕 집은 2월 영농 이슈',
    lead: '이달의 영농 키워드', image: 'bee-poster.webp?v=2', alt: '들판에서 벌통을 살피는 양봉 작업자',
    body: '계절이 바뀌기 시작하는 2월, 농가에서 살펴볼 영농 이슈를 소개합니다.'
  },
  {
    group: 'meet', navigation: 'meet', href: 'articles/rice-cake.html', category: '그 맛의 비하인드', title: '굳지 않는 떡의 비밀',
    lead: '떡지순례를 부르는 농업기술', image: 'rice-cake-wide.png', alt: '떡 이야기 원고 사진',
    body: '굳지 않는 떡은 어떻게 만들까요? 익숙한 먹거리의 식감을 지켜주는 농업기술을 살펴봅니다.'
  },
  {
    group: 'meet', navigation: 'meet', href: 'articles/market-science.html', category: '일상 속 숨은 농업과학 찾기', title: '설 시장 속 농업과학을 찾아라!',
    lead: '일상 속 숨은 농업과학 찾기', image: '../articles/visuals/market-illustration-hd.png', alt: '농업과학 찾기 시안',
    body: '설 명절 시장에서 만나는 농산물과 먹거리에는 어떤 농업과학이 숨어 있을까요? 장바구니에 담는 익숙한 먹거리부터 살펴봅니다.'
  },
  {
    group: 'meet', navigation: 'meet', category: '대체불가 K-farming', title: '아프리카 논에서 한국 기술이 자란다',
    lead: '아프리카의 벼농사와 한국 농업기술', image: 'k-farming-people.png', alt: '아프리카 논에서 벼를 살펴보는 농업인과 연구자 일러스트',
    body: '아프리카의 논에서 만나는 한국의 벼농사 기술을 소개합니다.'
  },
  {
    group: 'enjoy', navigation: 'enjoy', id: 'celebrity', category: '셀럽의 식탁', title: '셀럽의 식탁',
    lead: '콘텐츠 준비 중', body: '원고가 확정되면 이곳에서 읽을 수 있습니다.', pending: true
  },
  {
    group: 'enjoy', navigation: 'enjoy', id: 'beauty', href: 'articles/beauty.html', category: '트렌드 × 그린', title: '바르지 말고 드세요! 먹는 뷰티가 뜬다',
    lead: '농산물이 만난 새로운 식품 트렌드', image: 'edition/beauty.svg', alt: '먹는 뷰티 기사 이미지',
    body: '음료부터 간편하게 먹는 제품까지, 식탁으로 들어온 뷰티 트렌드를 농식품의 관점에서 살펴봅니다.'
  },
  {
    group: 'enjoy', navigation: 'enjoy', id: 'baseball', href: 'articles/baseball.html', category: '직관은 핑계고! 야구푸드 로컬투어', title: '직관은 핑계고! 야구푸드 로컬투어',
    lead: '개막 전에 챙기는 야구 푸드와 로컬투어', image: '../articles/visuals/baseball-field.svg', alt: '선수들이 뛰는 야구장 일러스트',
    body: '경기장에 가는 길에 만날 수 있는 지역의 맛을 소개합니다. 야구 관람과 함께 즐길 로컬푸드를 만나 보세요.'
  },
  {
    group: 'enjoy', navigation: 'enjoy', id: 'strawberry', href: 'strawberry-test/index.html', category: '취향 저격 품종 찾기', title: '나만의 딸기 취향 찾기',
    lead: '설향부터 금실까지, 여섯 가지 딸기', image: 'edition/strawberry.svg', alt: '신선한 딸기',
    body: '설향, 킹스베리, 아리향, 비타베리, 죽향, 금실. 비슷해 보이는 딸기도 품종마다 생김새와 향, 식감이 다릅니다.'
  },
  {
    group: 'live', navigation: 'live', id: 'healing', href: 'articles/healing.html', category: '치유농장', title: '겨울에도 꽃차가 피어나는 치유농장 온유원',
    lead: '농촌에서 보내는 느긋한 하루', image: '../articles/visuals/flower-harvest.webp', alt: '온유원 꽃밭에서 바구니로 쏟아지는 금잔화',
    body: '온유원에서는 겨울에도 꽃차를 만날 수 있습니다. 농장의 풍경과 꽃을 매개로 일상에 쉼을 더하는 치유농장 이야기입니다.'
  },
  {
    group: 'live', navigation: 'live', id: 'aquaponics', category: '귀농·귀촌 스토리', title: '아쿠아포닉스로 귀농의 길을 열다',
    lead: '서유채농장 홍민정 대표', image: 'farmer.webp', alt: '서유채농장의 시설과 재배 작물',
    body: '물고기 양식과 작물 재배를 연결하는 아쿠아포닉스. 이 방식으로 농사를 짓는 서유채농장 홍민정 대표의 귀농 이야기를 소개합니다.'
  },
  {
    group: 'live', navigation: 'live', id: 'strawberry-price', href: 'articles/fact-check.html', category: '그린 팩트체크', title: '올봄 농산물 값 폭등할까?',
    lead: '날씨 피해와 농산물 가격 사이', image: 'edition/fact-check.svg', alt: '농산물 가격을 살펴보는 소비자 일러스트',
    body: '딸기값은 왜 달라질까요? 출하 시기와 생산 여건에 따라 가격이 움직이는 배경을 짚어봅니다.'
  }
];

const tagRows = [
  ['BeeSion', '꽃가루받이', 'AI이삭이', '굳지않는떡', '숨은농업과학찾기', '먹는뷰티'],
  ['야구푸드', '취향저격딸기', '치유농장', '태안귀농', '딸기값팩트체크', '꿀벌응애']
];

function element(tagName, className, text) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

for (const [index, tags] of tagRows.entries()) {
  const track = document.querySelector(`[data-tag-row="${index}"]`);
  const group = element('div', 'ticker-group');
  group.append(...tags.map((tag) => element('span', 'tag', `#${tag}`)));
  for (const tag of tags) {
    const repeat = element('span', 'tag tag-repeat', `#${tag}`);
    repeat.setAttribute('aria-hidden', 'true');
    group.append(repeat);
  }
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  track.append(group, duplicate);
}

const dialog = document.getElementById('article');
const articleImage = document.getElementById('article-image');
let articleReturnFocus;

function openArticle(story) {
  document.getElementById('article-category').textContent = story.category;
  document.getElementById('article-title').textContent = story.title;
  document.getElementById('article-lead').textContent = story.lead;
  articleImage.hidden = !story.image;
  if (story.image) {
    articleImage.src = `media/${story.image}`;
    articleImage.alt = story.alt;
  } else {
    articleImage.removeAttribute('src');
  }
  document.getElementById('article-body').replaceChildren(element('p', '', story.body));
  dialog.showModal();
  dialog.scrollTop = 0;
}

dialog.addEventListener('close', () => {
  articleReturnFocus?.focus();
  articleReturnFocus = undefined;
});

const menus = [...document.querySelectorAll('.menu')];
const masthead = document.querySelector('.masthead');
const navigation = masthead.querySelector('nav');
const mega = document.createElement('div');
mega.className = 'mega-menu'; mega.id = 'mega-menu'; mega.hidden = true;
const megaInner = document.createElement('div'); megaInner.className = 'mega-menu-inner';
mega.append(megaInner); masthead.append(mega);
let menuTrigger;
const menuButtons = [];
function setMega(open, trigger) {
  if(trigger) menuTrigger=trigger;
  mega.hidden=!open; masthead.classList.toggle('mega-open',open);
  menuButtons.forEach(b=>b.setAttribute('aria-expanded',String(open)));
}
for (const old of menus) {
  const label=old.querySelector('summary').textContent.trim(), category=old.dataset.category;
  const button=element('button','mega-trigger',label);
  button.type='button'; button.setAttribute('aria-controls','mega-menu'); button.setAttribute('aria-expanded','false');
  old.replaceWith(button); menuButtons.push(button);
  const column=element('section','mega-column');
  column.setAttribute('aria-label',label);
  const title=element('h2','mega-column-title',label);column.append(title);
  const list=element('ul','mega-links');column.append(list);megaInner.append(column);
  for (const story of stories.filter(s=>s.navigation===category)) {
    const li=element('li');const link=element(story.href?'a':'button','',story.category);
    if(story.href)link.href=story.href;
    else {link.type='button';link.addEventListener('click',()=>{articleReturnFocus=button;openArticle(story);});}
    link.addEventListener('click',()=>setMega(false));li.append(link);list.append(li);
  }
  button.addEventListener('click',()=>setMega(true,button));
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')setMega(true,button);});
  button.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();setMega(true,button);column.querySelector('a,button')?.focus();}});
}
masthead.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!masthead.contains(document.activeElement))setMega(false);});
masthead.addEventListener('focusout',()=>{requestAnimationFrame(()=>{if(!masthead.contains(document.activeElement))setMega(false);});});
document.addEventListener('click',e=>{if(!masthead.contains(e.target))setMega(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mega.hidden){setMega(false);menuTrigger?.focus();}});



const displayPreferences = [
  { button: 'text-toggle', name: 'text', value: 'large' },
  { button: 'theme-toggle', name: 'theme', value: 'dark' }
];

for (const preference of displayPreferences) {
  const button = document.getElementById(preference.button);
  const storageKey = `greenmag-${preference.name}`;
  function setPreference(enabled) {
    if (enabled) document.documentElement.dataset[preference.name] = preference.value;
    else delete document.documentElement.dataset[preference.name];
    button.setAttribute('aria-pressed', String(enabled));
  }
  try { setPreference(localStorage.getItem(storageKey) === preference.value); } catch { /* Storage can be unavailable in private browsing. */ }
  button.addEventListener('click', () => {
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    setPreference(enabled);
    try { localStorage.setItem(storageKey, enabled ? preference.value : ''); } catch { /* The setting still works in this page. */ }
  });
}

const listenToggle = document.getElementById('listen-toggle');
const readingStatus = document.getElementById('reading-status');
const issueAudio = document.getElementById('issue-audio');
const audioTime = document.getElementById('audio-time');
const audioSeek = document.getElementById('audio-seek');

function syncMediaControl(button, glyph, paused, label) {
  button.setAttribute('aria-label', `${label} ${paused ? '재생' : '일시정지'}`);
  glyph.dataset.state = paused ? 'play' : 'pause';
}

function formatTime(seconds) {
  const wholeSeconds = Math.floor(seconds);
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`;
}

function syncAudio() {
  const duration = issueAudio.duration;
  const current = issueAudio.currentTime;
  const ready = Number.isFinite(duration) && duration > 0;
  syncMediaControl(listenToggle, document.getElementById('audio-icon'), issueAudio.paused, '2월호 소개 음성');
  audioTime.textContent = formatTime(current);
  listenToggle.disabled = !ready;
  audioSeek.disabled = !ready;
  if (!ready) return;
  audioSeek.max = String(duration);
  audioSeek.value = String(current);
  audioSeek.setAttribute('aria-valuetext', `${formatTime(current)} / ${formatTime(duration)}`);
  audioSeek.style.setProperty('--progress', `${100 * current / duration}%`);
}

function showReadingError() {
  readingStatus.textContent = '음성을 불러오지 못했습니다. 잠시 후 다시 재생해 주세요.';
  readingStatus.hidden = false;
}

for (const event of ['loadedmetadata', 'durationchange', 'timeupdate', 'play', 'pause', 'ended', 'seeked']) {
  issueAudio.addEventListener(event, syncAudio);
}
issueAudio.addEventListener('error', showReadingError);
audioSeek.addEventListener('input', () => { issueAudio.currentTime = audioSeek.valueAsNumber; });
listenToggle.addEventListener('click', () => {
  readingStatus.hidden = true;
  if (issueAudio.paused) issueAudio.play().catch(showReadingError);
  else issueAudio.pause();
});
syncAudio();
// Load the short introduction once so seeking works without HTTP range support.
fetch(issueAudio.dataset.src)
  .then((response) => {
    if (!response.ok) throw new Error('Could not load issue audio');
    return response.blob();
  })
  .then((audioFile) => { issueAudio.src = URL.createObjectURL(audioFile); })
  .catch(showReadingError);

function createStoryCard(story) {
  if (story.layout === 'feel-banner') {
    const banner = element('article', 'agri-feature');
    banner.innerHTML = `<a class="agri-poster" href="articles/agri-tech.html" aria-label="전지적 농업기술 시점 상세페이지"><img src="media/beesion-detective-poster.png" alt="AI 탐정 비전의 특별한 수사, 딸기와 꿀벌, 돋보기를 든 탐정 캐릭터" loading="lazy"></a><div class="agri-copy"><p class="feature-label">전지적 농업기술 시점</p><h3>벌통 속 숨은 해충,<br>AI 탐정 비전의 특별한 수사</h3><p class="feature-tags">#스마트양봉 #꿀벌응애 #BeeSion</p><a class="feature-action" href="articles/agri-tech.html">이야기 살펴보기 <span aria-hidden="true">→</span></a></div>`;
    return banner;
  }
  const card = element('article', story.layout ? `card card--${story.layout}` : 'card');
  if (story.image && story.layout !== 'feel-banner') {
    const frame = element('div', 'image-wrap');
    const image = element('img');
    image.src = `media/${story.image}`;
    image.alt = story.alt;
    image.loading = 'lazy';
    frame.append(image);
    if (story.id === 'baseball') {
      frame.classList.add('baseball-thumb');
      frame.insertAdjacentHTML('beforeend', '<strong>야구 푸드<br>& 로컬투어</strong><span class="thumb-food thumb-food-chicken" aria-hidden="true"></span><span class="thumb-food thumb-food-dumpling" aria-hidden="true"></span><span class="thumb-food thumb-food-ball" aria-hidden="true"></span>');
    }
    card.append(frame);
  } else if (!story.pending && story.layout !== 'feel-banner') {
    const categoryImage = element('div', 'image-wrap text-cover', story.category);
    categoryImage.setAttribute('aria-hidden', 'true');
    card.append(categoryImage);
  }
  const copy = element('div', 'card-copy');
  const title = element('h3');
  const button = element(story.href ? 'a' : 'button', 'card-link', story.layout === 'feel-banner' ? story.category : story.title);
  if (story.href) button.href = story.href;
  else { button.type = 'button'; button.addEventListener('click', () => openArticle(story)); }
  title.append(button);
  if (story.category !== story.title && story.layout !== 'feel-banner') copy.append(element('p', 'card-tag', story.category));
  copy.append(title);
  if (story.layout === 'feel-banner') copy.append(element('p', 'card-lead', story.title));
  card.append(copy);
  return card;
}

for (const story of stories) {
  if (story.id) {
    if (story.href) continue;
    document.querySelector(`[data-story="${story.id}"]`).addEventListener('click', () => openArticle(story));
    continue;
  }
  const target = story.group === 'feature' ? 'feature-card' : `${story.group}-cards`;
  document.getElementById(target).append(createStoryCard(story));
}

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const keywords = document.querySelector('.keywords');
const tickerToggle = document.getElementById('ticker-toggle');

function setTickerPaused(paused) {
  keywords.classList.toggle('is-paused', paused);
  syncMediaControl(tickerToggle, document.getElementById('ticker-icon'), paused, '해시태그 움직임');
}

tickerToggle.addEventListener('click', () => setTickerPaused(!keywords.classList.contains('is-paused')));

const video = document.getElementById('hero-video');
const videoToggle = document.getElementById('video-toggle');

function syncVideoToggle() {
  syncMediaControl(videoToggle, document.getElementById('video-icon'), video.paused, '메인 영상');
}

function playVideo() {
  video.play().catch(syncVideoToggle);
}

video.addEventListener('play', syncVideoToggle);
video.addEventListener('pause', syncVideoToggle);
videoToggle.addEventListener('click', () => {
  if (video.paused) playVideo();
  else video.pause();
});

function applyMotionPreference() {
  keywords.classList.toggle('was-reduced', motion.matches);
  setTickerPaused(motion.matches);
  if (motion.matches) video.pause();
  else playVideo();
}

if (motion.addEventListener) motion.addEventListener('change', applyMotionPreference);
applyMotionPreference();
