document.addEventListener('DOMContentLoaded', () => {
  const frame = document.getElementById('berry-test-frame');
  const section = document.getElementById('berry-test');
  if (!frame || !section) return;

  window.addEventListener('message', (event) => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const data = event.data;
    if (!data || data.source !== 'greenmagazine-berry-test') return;
    if (data.type === 'resize' && Number.isFinite(data.height)) {
      frame.style.height = `${Math.max(300, Math.min(data.height, 3000))}px`;
    }
    if (data.type === 'screen') {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
