/* CodeLearn Academy - Global Search Engine */
window.CodeLearnSearch = (function () {
  function highlightMatch(text, query) {
    const safe = CodeLearnApp.escapeHtml(text);
    if (!query) return safe;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp(`(${escaped})`, 'gi'), '<span class="search-highlight">$1</span>');
  }

  function buildIndex() {
    const results = [];
    const data = window.CodeLearnData || {};

    CodeLearnApp.LANGUAGES.forEach(lang => {
      results.push({
        type: 'Language',
        title: `${lang.name} Course`,
        subtitle: lang.description,
        url: `course.html?lang=${lang.id}`,
        searchText: `${lang.name} ${lang.shortName} ${lang.description}`.toLowerCase()
      });
    });

    CodeLearnApp.getAllTopics().forEach(t => {
      results.push({
        type: `${t.language.toUpperCase()} Topic`,
        title: t.name,
        subtitle: t.definition,
        url: `course.html?lang=${t.language}&topic=${encodeURIComponent(t.id)}`,
        searchText: `${t.name} ${t.language} ${t.category} ${t.definition} ${t.explanation}`.toLowerCase()
      });
      results.push({
        type: 'Short Note',
        title: `${t.name} (Handwritten Note)`,
        subtitle: t.definition,
        url: `short-notes.html?lang=${t.language}&topic=${encodeURIComponent(t.id)}`,
        searchText: `${t.name} short note ${t.language} ${t.definition}`.toLowerCase()
      });
    });

    const practice = data.practicePrograms || [];
    practice.forEach(p => {
      results.push({
        type: 'Practice Program',
        title: `${p.title} (${p.language.toUpperCase()})`,
        subtitle: p.problem,
        url: `practice.html?lang=${p.language}&id=${encodeURIComponent(p.id)}`,
        searchText: `${p.title} ${p.language} ${p.problem}`.toLowerCase()
      });
    });

    const quizzes = data.quizData || {};
    Object.keys(quizzes).forEach(lang => {
      (quizzes[lang] || []).forEach((q, idx) => {
        results.push({
          type: `Quiz (${lang.toUpperCase()})`,
          title: q.question,
          subtitle: `Difficulty: ${q.difficulty}`,
          url: `quiz.html?lang=${lang}&q=${idx}`,
          searchText: `${q.question} ${lang} ${q.explanation}`.toLowerCase()
        });
      });
    });

    return results;
  }

  function bindSearch() {
    const input = document.getElementById('globalSearchInput');
    const dropdown = document.getElementById('globalSearchDropdown');
    if (!input || !dropdown) return;

    let cachedIndex = null;

    input.addEventListener('input', () => {
      const q = input.value.trim();
      if (!q) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }
      if (!cachedIndex) cachedIndex = buildIndex();
      const qLower = q.toLowerCase();
      const matches = cachedIndex.filter(item => item.searchText.includes(qLower)).slice(0, 14);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-result-item"><div class="search-result-title">No results found for "${CodeLearnApp.escapeHtml(q)}"</div><div class="search-result-meta">Try searching Python, Loop, Flexbox, JVM, or Binary Search.</div></div>`;
      } else {
        dropdown.innerHTML = matches.map(m => `
          <a href="${m.url}" class="search-result-item">
            <div class="search-result-meta">
              <span class="badge">${CodeLearnApp.escapeHtml(m.type)}</span>
            </div>
            <div class="search-result-title">${highlightMatch(m.title, q)}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${highlightMatch(m.subtitle, q)}</div>
          </a>
        `).join('');
      }
      dropdown.classList.add('open');
    });

    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
      }
    });
  }

  return { bindSearch };
})();
