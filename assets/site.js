(() => {
  'use strict';

  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      }
    });
  }

  // Hardware matrix filter
  const filter = document.getElementById('hardware-filter');
  const rows = Array.from(document.querySelectorAll('.matrix tbody tr'));
  const count = document.getElementById('hardware-count');
  const empty = document.getElementById('hardware-empty');
  if (filter) {
    const update = () => {
      const query = filter.value.trim().toLowerCase();
      let visible = 0;
      for (const row of rows) {
        const match = !query || row.textContent.toLowerCase().includes(query);
        row.hidden = !match;
        if (match) visible += 1;
      }
      if (count) count.textContent = `${visible} / ${rows.length} subsystems`;
      if (empty) empty.hidden = visible !== 0;
    };
    filter.addEventListener('input', update);
    update();
  }

  // Copy code snippets
  document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.parentElement.querySelector('code');
      if (!code || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(code.textContent);
        const original = button.textContent;
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = original; }, 1500);
      } catch {
        button.textContent = 'Copy failed';
      }
    });
  });
})();
