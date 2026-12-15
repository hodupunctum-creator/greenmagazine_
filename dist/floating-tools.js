(() => {
  const isArticle = location.pathname.includes('/articles/');
  const tools = document.querySelector('.reading-tools');
  if (!tools) return;

  const icons = {
    text: '<text x="2" y="17" font-size="14" font-weight="800" fill="currentColor" stroke="none">가</text><path d="M17 7v8M13 11h8"/>',
    theme: '<path d="M12 3a9 9 0 1 0 9 9A9 9 0 0 0 12 3Z"/><path d="M12 3v18"/>',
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
      duration.textContent = '/ 0:00';
      time.after(duration);
    }
  }
})();
