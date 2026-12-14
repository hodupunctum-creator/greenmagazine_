const design = document.getElementById('design-content');
const reader = document.getElementById('reader-content');
const designButton = document.getElementById('design-mode');
const readingButton = document.getElementById('reading-mode');
const fontButton = document.getElementById('font-size');
function setReading(reading) {
  design.hidden = reading;
  reader.hidden = !reading;
  designButton.setAttribute('aria-pressed', String(!reading));
  readingButton.setAttribute('aria-pressed', String(reading));
  fontButton.hidden = !reading;
}
designButton?.addEventListener('click', () => setReading(false));
readingButton?.addEventListener('click', () => setReading(true));
fontButton?.addEventListener('click', () => {
  const large = document.body.classList.toggle('large');
  fontButton.setAttribute('aria-pressed', String(large));
});
const viewer = document.getElementById('image-viewer');
const zoomImage = document.getElementById('zoom-image');
document.querySelectorAll('.zoom-link').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    zoomImage.src = link.href;
    zoomImage.alt = link.querySelector('img').alt;
    viewer.showModal();
    viewer.querySelector('.zoom-scroll').scrollTo(0, 0);
  });
});
viewer?.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
document.getElementById('share')?.addEventListener('click', async () => {
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText(location.href);
    status.textContent = '기사 링크를 복사했습니다.';
  } catch {
    status.textContent = '주소창의 링크를 복사해 주세요.';
  }
  status.hidden = false;
  setTimeout(() => { status.hidden = true; }, 3000);
});
