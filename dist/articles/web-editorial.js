(() => {
const progress = document.querySelector('.reading-progress i');
function updateProgress() {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${height > 0 ? Math.min(100, 100 * scrollY / height) : 0}%`;
}
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
updateProgress();
document.getElementById('font-toggle')?.addEventListener('click', event => {
  event.currentTarget.setAttribute('aria-pressed', String(document.body.classList.toggle('large')));
});
document.getElementById('copy-link')?.addEventListener('click', async () => {
  const status = document.getElementById('status');
  try { await navigator.clipboard.writeText(location.href); status.textContent = '기사 링크를 복사했습니다.'; }
  catch { status.textContent = '주소창의 링크를 복사해 주세요.'; }
  status.hidden = false;
  setTimeout(() => { status.hidden = true; }, 3000);
});
const dialog = document.getElementById('art-viewer');
document.querySelectorAll('.image-zoom').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  document.getElementById('zoom-art').src = link.href;
  dialog.showModal();
}));

})();