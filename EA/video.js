// video.js
(() => {
  const genBtn = document.getElementById('btn-generate');
  const list = document.getElementById('video-list');

  if (genBtn && list) {
    genBtn.addEventListener('click', async () => {
      const input = document.querySelector('.vm-prompt-input');
      const prompt = (input?.value || '').trim();
      if (!prompt) return;

      genBtn.disabled = true;
      genBtn.style.opacity = '.7';

      try {
        const res = await fetch('video.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt })
        });
        const data = await res.json();

        const grid = list.querySelector('.video-grid');
        const url = data.thumbnail || 'https://images.unsplash.com/photo-1606115915090-1c1be1021ff1?q=60&w=600';

        const card = document.createElement('article');
        card.className = 'video-card';
        card.innerHTML = `
          <img src="${url}" class="video-thumb" alt="">
          <div class="video-meta">
            <h3 class="video-name">${prompt.slice(0, 50)}</h3>
            <p class="video-info">Motion 2.0 • 720p</p>
          </div>
        `;
        grid.prepend(card);
      } catch (err) {
        console.error(err);
        alert('Erro ao gerar vídeo.');
      } finally {
        genBtn.disabled = false;
        genBtn.style.opacity = '1';
      }
    });
  }
})();
