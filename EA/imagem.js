// imagem.js — mostra motivos do erro e funciona com o HTML atual
(() => {
  const btn   = document.querySelector('.img-generate-btn');
  const grid  = document.getElementById('img-grid');
  const input = document.getElementById('img-prompt-input');

  if (!btn || !grid || !input) return;

  const addCard = (url, prompt) => {
    const card = document.createElement('article');
    card.className = 'img-card';
    card.innerHTML = `
      <img src="${url}" class="img-thumb" alt="">
      <div class="img-meta">
        <h3 class="img-name">${(prompt || 'New image').slice(0, 80)}</h3>
        <p class="img-info">Gerado · 1024 × 1024</p>
      </div>
    `;
    grid.prepend(card);
  };

  async function generate() {
    const prompt = (input.value || '').trim();
    if (!prompt) {
      alert('Digite um prompt primeiro 🙂');
      return;
    }

    btn.disabled = true;
    btn.style.opacity = '0.7';

    try {
      const res = await fetch('imagem.php', {
        method : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body   : JSON.stringify({ prompt })
      });

      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch { data = { error: 'bad_json', raw: text }; }

      if (!res.ok) {
        alert(`Falha HTTP ${res.status}. Detalhe: ${data?.error || data?.raw || 'sem detalhe'}`);
      } else if (data?.image) {
        addCard(data.image, prompt);
        if (data.warning || data.error) {
          console.warn('Detalhe do servidor:', data);
        }
      } else {
        alert(`Não foi possível gerar a imagem.\nDetalhe: ${data?.error || 'sem detalhe'}`);
        console.warn('Resposta:', data);
      }
    } catch (e) {
      alert('Erro de rede ao chamar imagem.php. Rode via http://localhost:8000/');
      console.error(e);
    } finally {
      btn.disabled = false;
      btn.style.opacity = '1';
    }
  }

  btn.addEventListener('click', generate);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      generate();
    }
  });
})();
