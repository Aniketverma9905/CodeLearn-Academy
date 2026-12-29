/* CodeLearn Academy - Practice Programs Controller */
(function () {
  let currentLang = 'python';

  function init() {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');
    if (langParam && CodeLearnApp.LANGUAGES.some(l => l.id === langParam)) {
      currentLang = langParam;
    }
    renderTabs();
    renderPrograms();
  }

  function renderTabs() {
    const wrap = document.getElementById('practiceLangTabs');
    if (!wrap) return;
    wrap.innerHTML = CodeLearnApp.LANGUAGES.map(l => `
      <button type="button" class="btn btn-sm ${l.id === currentLang ? 'btn-primary' : 'btn-secondary'}" data-lang="${l.id}">
        <img src="${l.logo}" alt="${l.shortName}" style="width:18px;height:18px;">
        ${l.shortName}
      </button>
    `).join('');

    wrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentLang = btn.dataset.lang;
        renderTabs();
        renderPrograms();
      });
    });
  }

  function renderPrograms() {
    const listEl = document.getElementById('practiceList');
    if (!listEl) return;
    const all = (window.CodeLearnData && window.CodeLearnData.practicePrograms) || [];
    const items = all.filter(p => p.language === currentLang);

    listEl.innerHTML = items.map((p, idx) => `
      <div class="glass-card" id="${p.id}" style="margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <span class="badge">${p.language.toUpperCase()}</span>
            <span class="badge badge-purple">${p.difficulty}</span>
            <h2 style="margin-top:8px;font-size:1.2rem;">${idx + 1}. ${CodeLearnApp.escapeHtml(p.title)}</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary anim-prac-btn" data-anim="${p.animKey || 'py-variables'}">▶ Animated Execution</button>
            <button type="button" class="btn btn-sm btn-secondary copy-prac-btn" data-id="${p.id}">Copy Code</button>
          </div>
        </div>
        <p style="margin-bottom:8px;"><strong>Problem:</strong> ${CodeLearnApp.escapeHtml(p.problem)}</p>
        <p style="margin-bottom:12px;color:var(--text-secondary);"><strong>Approach:</strong> ${CodeLearnApp.escapeHtml(p.approach)}</p>
        <div class="code-block-wrap" style="margin-bottom:12px;">
          <pre class="code-pre">${CodeLearnApp.highlightCode(p.code)}</pre>
        </div>
        <p style="margin-bottom:8px;font-size:0.92rem;color:var(--text-secondary);"><strong>Explanation:</strong> ${CodeLearnApp.escapeHtml(p.explanation)}</p>
        <div class="output-box">${CodeLearnApp.escapeHtml(p.output)}</div>
      </div>
    `).join('');

    listEl.querySelectorAll('.copy-prac-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = items.find(i => i.id === btn.dataset.id);
        if (item) CodeLearnApp.copyText(item.code, 'Program code copied!');
      });
    });

    listEl.querySelectorAll('.anim-prac-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        CodeLearnAnimations.openByKey(btn.dataset.anim);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
