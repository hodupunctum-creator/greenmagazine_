const marketItems = [{"id": 0, "title": "굳지 않는 떡 기술", "short": "말랑한 떡", "hint": "따끈한 김이 모락모락! 길쭉한 가래떡이 놓인 가게를 찾아보세요.", "body": "떡이 딱딱해지는 건 시간이 지나며 전분이 굳는 ‘노화’ 때문이에요. 농촌진흥청은 떡메로 치는 방법과 수분 조절 기술을 이용해 첨가물 없이도 하루가 지나도록 말랑한 떡을 만들었어요.", "x": 14, "y": 28, "w": 24, "h": 12}, {"id": 1, "title": "국산 사과 품종 아리수", "short": "사과 아리수", "hint": "과일가게에 빨갛게 쌓인 사과를 찾아보세요.", "body": "2010년 농촌진흥청이 ‘양광’과 ‘천추’를 교배해 육성한 국산 사과예요. 껍질에 붉은빛이 잘 들고, 아삭한 과육에 단맛과 신맛이 어우러져요.", "x": 76, "y": 51, "w": 20, "h": 10}, {"id": 2, "title": "국산 감귤 품종 탐나는봉", "short": "탐나는봉", "hint": "사과 옆에 볼록한 꼭지가 있는 노란 감귤이 보여요.", "body": "꼭지 부분이 볼록하고 당도가 높은 감귤이에요. 미국 업체에 로열티를 받고 기술을 수출해 우리 감귤 품종 첫 해외 진출 기록을 세웠어요.", "x": 93, "y": 51, "w": 16, "h": 10}, {"id": 3, "title": "국산 벼 품종 알찬미", "short": "쌀 알찬미", "hint": "곡식 가게의 커다란 쌀자루에 벼 이삭이 그려져 있어요.", "body": "농촌진흥청과 이천시가 함께 개발한 밥맛 좋은 벼예요. 줄무늬잎마름병에 강하고, 2022년에는 ‘임금님표이천쌀’ 원료곡으로 쓰이던 일본 품종 ‘추청’을 완전히 대신하게 됐어요.", "x": 53, "y": 26, "w": 18, "h": 14}, {"id": 4, "title": "검정콩 품종 청자5호", "short": "검정콩 청자5호", "hint": "커다란 대야에 까만 콩이 가득 담겨 있어요.", "body": "서리태처럼 속이 푸른 검정콩으로 2017년 태어났어요. 꼬투리가 높게 달리고 잘 터지지 않아 기계로 수확하기 쉬워요. 청자5호를 심는 면적은 2020년부터 2025년까지 약 12배로 늘었어요.", "x": 14, "y": 91, "w": 24, "h": 13}, {"id": 5, "title": "국산 잡곡 황금비율", "short": "잡곡 황금비율", "hint": "봉지마다 여러 가지 곡물이 알록달록 섞여 있어요.", "body": "잡곡은 섞는 비율이 중요해요. 농촌진흥청은 국산 잡곡 30여 종을 분석해 혈당·혈압 관리용 최적 혼합비율을 찾아 특허를 받았고, 혼합곡·선식 같은 제품으로 나오고 있어요.", "x": 43, "y": 91, "w": 25, "h": 13}, {"id": 6, "title": "천연염색·실크 기술", "short": "천연염색·실크", "hint": "꽃무늬 옷감이 펼쳐진 포목점을 찾아보세요.", "body": "쪽과 홍화, 양파 껍질은 옷감에 색을 내는 천연염색 재료예요. 비단실을 뽑는 누에고치는 쓰임새가 더 다양해요. 농촌진흥청은 누에고치를 이용해 손상된 고막을 덮는 실크패치도 개발했어요.", "x": 82, "y": 90, "w": 30, "h": 18}];
(() => {
  const $ = id => document.getElementById(id), key = 'gm-market-found-v2';
  let found = new Set(), zoom = 1, px = 0, py = 0, width = 0, current = 0, hintTimer;
  try { found = new Set(JSON.parse(localStorage.getItem(key) || '[]').filter(n => Number.isInteger(n) && n >= 0 && n < 7)); } catch {}
  const scene = $('scene'), paper = $('scene-paper'), dialog = $('discovery');
  const spots = [...document.querySelectorAll('.spot')], clues = [...document.querySelectorAll('.clue')];
  function render() {
    spots.forEach((e,i) => e.classList.toggle('found',found.has(i)));
    clues.forEach((e,i) => { e.classList.toggle('found',found.has(i)); e.setAttribute('aria-label',marketItems[i].title + (found.has(i)?' 발견 완료, 설명 보기':' 단서 보기')); });
    $('found-count').textContent = found.size;
    $('show-result').hidden = found.size !== 7;
    try { localStorage.setItem(key, JSON.stringify([...found])); } catch {}
  }
  function position() {
    const bx = Math.max(0,(width*zoom-scene.clientWidth)/2+15), by = Math.max(0,(width*1470/1070*zoom-scene.clientHeight)/2+15);
    px = Math.max(-bx,Math.min(bx,px)); py = Math.max(-by,Math.min(by,py));
    paper.style.width = Math.round(width * zoom) + 'px';
    paper.style.transform = `translate(calc(-50% + ${Math.round(px)}px),calc(-50% + ${Math.round(py)}px))`;
    $('zoom-value').textContent = Math.round(zoom*100)+'%';
    $('zoom-out').disabled = zoom <= 1; $('zoom-in').disabled = zoom >= 4;
  }
  function fit() { width = Math.max(10,Math.min(scene.clientWidth-24,(scene.clientHeight-24)*1070/1470)); paper.style.width=width+'px'; position(); }
  function resize() { $('market-game').style.setProperty('--header-height',document.querySelector('.masthead').offsetHeight+'px'); if (!$('play-screen').hidden) fit(); }
  new ResizeObserver(resize).observe(document.querySelector('.masthead'));
  new ResizeObserver(() => { if (!$('play-screen').hidden) fit(); }).observe(scene);
  function start() { window.scrollTo(0,0); requestAnimationFrame(() => { resize(); scene.focus({preventScroll:true}); }); }
  function reset() { found.clear(); render(); zoom=1; px=py=0; spots.forEach(e=>e.classList.remove('hinted')); $('finish').close(); dialog.close(); start(); }
  function show(id,discover=false) {
    current=id; const item=marketItems[id];
    if(discover) { found.add(id); render(); }
    $('discovery-art').replaceChildren(clues[id].querySelector('svg').cloneNode(true));
    $('discovery-label').textContent=found.has(id)?`발견했어요 · ${found.size} / 7`:`단서 ${String(id+1).padStart(2,'0')}`;
    $('discovery-title').textContent=item.title;
    $('discovery-copy').textContent=found.has(id)?item.body:item.hint;
    $('hint-place').hidden=found.has(id);
    $('discovery-next').textContent=found.size===7?'발견 결과 보기':found.has(id)?'계속 찾아보기':'그림에서 찾아보기';
    dialog.showModal();
  }
  $('event-open').onclick=()=>$('event-info').showModal();
  $('event-close').onclick=()=>$('event-info').close();
  $('event-continue').onclick=()=>$('event-info').close();
  $('help-game').onclick=()=>$('game-help').showModal();
  $('close-help').onclick=()=>$('game-help').close();
  $('continue-game').onclick=()=>$('game-help').close();
  $('restart-game').onclick=reset; $('finish-event').onclick=()=>{ $('finish').close(); $('event-info').showModal(); };
  $('show-result').onclick=()=>$('finish').showModal();
  $('close-finish').onclick=()=>$('finish').close();
  $('close-discovery').onclick=()=>dialog.close();
  $('discovery-next').onclick=()=>{ dialog.close(); if(found.size===7) $('finish').showModal(); };
  clues.forEach((e,i)=>e.onclick=()=>show(i));
  $('hint-place').onclick=()=>{ dialog.close(); const t=marketItems[current]; zoom=2.5; px=-(t.x/100-.5)*width*zoom; py=-(t.y/100-.5)*width*1470/1070*zoom; position(); spots.forEach(e=>e.classList.remove('hinted')); spots[current].classList.add('hinted'); clearTimeout(hintTimer); hintTimer=setTimeout(()=>spots.forEach(e=>e.classList.remove('hinted')),4000); };
  function changeZoom(value) { const old=zoom; zoom=Math.max(1,Math.min(4,value)); px*=zoom/old; py*=zoom/old; position(); }
  $('zoom-in').onclick=()=>changeZoom(zoom*1.4); $('zoom-out').onclick=()=>changeZoom(zoom/1.4);
  $('zoom-reset').onclick=()=>{zoom=1;px=py=0;position();};
  const pointers=new Map(); let drag=null, distance=0;
  scene.addEventListener('pointerdown',e=>{
    if(e.target.closest('.map-tools'))return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}); scene.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,target:e.target.closest('.spot'),moved:false};
    if(pointers.size===2){const [a,b]=[...pointers.values()];distance=Math.hypot(a.x-b.x,a.y-b.y);drag.moved=true;}
  });
  scene.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){const [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(distance)changeZoom(zoom*d/distance);distance=d;drag.moved=true;return;}
    if(!drag)return;
    if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>5)drag.moved=true;
    if(drag.moved){px+=e.clientX-drag.x;py+=e.clientY-drag.y;position();}
    drag.x=e.clientX;drag.y=e.clientY;
  });
  scene.addEventListener('pointerup',e=>{pointers.delete(e.pointerId);if(drag&&!drag.moved&&drag.target)show(Number(drag.target.dataset.id),true);drag=null;distance=0;});
  scene.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);drag=null;distance=0;});
  spots.forEach((e,i)=>e.addEventListener('click',event=>{if(event.detail===0)show(i,true);}));
  scene.addEventListener('keydown',e=>{if(e.target!==scene)return;const actions={'+':()=>changeZoom(zoom*1.4),'-':()=>changeZoom(zoom/1.4),ArrowLeft:()=>px+=40,ArrowRight:()=>px-=40,ArrowUp:()=>py+=40,ArrowDown:()=>py-=40};if(actions[e.key]){e.preventDefault();actions[e.key]();position();}});
  render();
  requestAnimationFrame(resize);
})();

