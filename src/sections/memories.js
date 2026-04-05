/**
 * Memories — YouTube video modal
 */
export function initMemories() {
  const modal = document.getElementById('video-modal');
  const player = document.getElementById('video-modal-player');
  const closeBtn = document.getElementById('video-modal-close');
  const backdrop = document.getElementById('video-modal-backdrop');

  if (!modal || !player) return;

  // Click on video thumbnails
  document.querySelectorAll('.memory-card__thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const videoId = thumb.dataset.video;
      if (!videoId) return;

      player.innerHTML = `<iframe 
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen
        title="Le Fiestus Video"></iframe>`;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    player.innerHTML = '';
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}
