(() => {
  const isArticle = location.pathname.includes('/articles/');
  const tools = document.querySelector('.reading-tools');
  if (!tools) return;

  const icons = {
    text: '<text x="2" y="17" font-size="14" font-weight="800" fill="currentColor" stroke="none">가</text><path d="M17 7v8M13 11h8"/>',
    theme: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
    subscribe: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    issue: '<path d="M5 3.5h11l3 3V20H5z"/><path d="M16 3.5V7h3M8 11h8M8 15h8"/>',
    headphones: '<path d="M3 13v-2a9 9 0 0 1 18 0v2M3 13h3v7H5a2 2 0 0 1-2-2zm18 0h-3v7h1a2 2 0 0 0 2-2z"/>',
    top: '<path d="M12 20V4M5 11l7-7 7 7"/>'
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  const dock = document.createElement('aside');
  dock.className = 'floating-tools';
  dock.setAttribute('aria-label', '빠른 메뉴');

  function add(control, label, icon) {
    const item = document.createElement('div');
    item.className = 'floating-tool';
    control.classList.add('floating-tool-control');
    control.setAttribute('aria-label', label);
    control.setAttribute('title', label);
    control.innerHTML = svg(icon);
    const tooltip = document.createElement('span');
    tooltip.className = 'floating-tooltip';
    tooltip.textContent = label;
    item.append(control, tooltip);
    dock.append(item);
  }

  for (const [id, label, icon] of [
    ['text-toggle', '글자 크기 키우기', 'text'],
    ['theme-toggle', '다크모드', 'theme']
  ]) {
    const button = document.getElementById(id);
    if (button) add(button, label, icon);
  }
  const subscribe = document.createElement('a');
  subscribe.href = 'https://www.rda.go.kr/event/mailling/index.jsp';
  add(subscribe, '구독신청', 'subscribe');
  const issue = document.createElement('a');
  issue.href = isArticle ? 'issue.html' : 'articles/issue.html';
  add(issue, '이번 호 전체 보기', 'issue');
  const top = document.createElement('a');
  top.href = '#top';
  add(top, '맨 위로', 'top');
  document.body.append(dock);
  document.querySelectorAll('.top-link').forEach((link) => link.remove());

  // Measure each visible text size before enlargement. Fixed CSS sizes used to
  // make some large headings smaller when the reader setting was switched on.
  const textButton = document.getElementById('text-toggle');
  const originalFonts = new Map();
  let textRefreshQueued = false;
  const textElements = () => [...document.body.querySelectorAll('*')].filter((element) =>
    !element.closest('svg, script, style, noscript') &&
    (element.matches('h1,h2,h3,h4,h5,h6,p,li,a,button,label,figcaption,blockquote,small,dt,dd,th,td,summary,input,textarea') ||
      [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim()))
  );
  function refreshTextSize() {
    textRefreshQueued = false;
    const enlarged = document.documentElement.dataset.text === 'large';
    for (const [element, original] of originalFonts) {
      if (!element.isConnected) { originalFonts.delete(element); continue; }
      if (original.value) element.style.setProperty('font-size', original.value, original.priority);
      else element.style.removeProperty('font-size');
    }
    if (enlarged) {
      delete document.documentElement.dataset.text;
      const sizes = textElements().map((element) => [element, parseFloat(getComputedStyle(element).fontSize)]);
      for (const [element, base] of sizes) {
        if (!originalFonts.has(element)) originalFonts.set(element, {
          value: element.style.getPropertyValue('font-size'),
          priority: element.style.getPropertyPriority('font-size')
        });
        if (Number.isFinite(base)) element.style.setProperty('font-size', `${Math.round(base * 1.22 * 10) / 10}px`, 'important');
      }
      document.documentElement.dataset.text = 'large';
    }
    if (textButton) {
      const label = enlarged ? '글자 크기 원래대로' : '글자 크기 키우기';
      textButton.setAttribute('aria-label', label);
      textButton.setAttribute('title', label);
      const tooltip = textButton.parentElement?.querySelector('.floating-tooltip');
      if (tooltip && tooltip.textContent !== label) tooltip.textContent = label;
    }
  }
  function queueTextRefresh() {
    if (textRefreshQueued) return;
    textRefreshQueued = true;
    requestAnimationFrame(refreshTextSize);
  }
  if (textButton) {
    textButton.addEventListener('click', refreshTextSize);
    new MutationObserver((changes) => {
      if (document.documentElement.dataset.text === 'large' && changes.some((change) => change.addedNodes.length)) queueTextRefresh();
    }).observe(document.body, { childList: true, subtree: true });
    refreshTextSize();
  }

  tools.querySelectorAll('a').forEach((link) => link.remove());
  tools.querySelector('.audio-label')?.remove();
  const audioTool = tools.querySelector('.audio-tool');
  if (audioTool) {
    const headphones = document.createElement('span');
    headphones.className = 'audio-headphones';
    headphones.setAttribute('aria-hidden', 'true');
    headphones.innerHTML = svg('headphones');
    audioTool.prepend(headphones);
    const time = document.getElementById('audio-time');
    if (time && !document.getElementById('audio-duration')) {
      const duration = document.createElement('span');
      duration.id = 'audio-duration';
      duration.className = 'audio-duration';
      const seconds = Number(document.getElementById('issue-audio')?.dataset.duration) || 0;
      duration.textContent = `/ ${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
      time.after(duration);
    }
  }
})();
