/* CodeLearn Academy - Course Learning Page Controller */
(function () {
  let currentLang = 'python';
  let topics = [];
  let currentIndex = 0;

  function init() {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');
    const topicParam = params.get('topic');

    if (langParam && CodeLearnApp.LANGUAGES.some(l => l.id === langParam)) {
      currentLang = langParam;
    }

    renderLanguageTabs();
    loadLanguage(currentLang, topicParam);

    const searchInput = document.getElementById('topicSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => renderTopicList(searchInput.value.trim().toLowerCase()));
    }

    const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
    const sidebar = document.getElementById('topicSidebar');
    if (toggleSidebarBtn && sidebar) {
      toggleSidebarBtn.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
    }
  }

  function renderLanguageTabs() {
    const wrap = document.getElementById('courseLangTabs');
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
        renderLanguageTabs();
        loadLanguage(currentLang, null);
      });
    });
  }

  function loadLanguage(langId, topicId) {
    topics = CodeLearnApp.getAllTopicsByLang(langId);
    currentIndex = 0;
    if (topicId) {
      const idx = topics.findIndex(t => t.id === topicId);
      if (idx !== -1) currentIndex = idx;
    }
    const langInfo = CodeLearnApp.LANGUAGES.find(l => l.id === langId);
    const titleEl = document.getElementById('courseSidebarTitle');
    if (titleEl && langInfo) {
      titleEl.textContent = `${langInfo.name} (${topics.length} Topics)`;
    }
    renderTopicList('');
    renderCurrentTopic();
  }

  function renderTopicList(filter) {
    const listEl = document.getElementById('topicSidebarList');
    if (!listEl) return;
    const completed = CodeLearnStorage.getCompletedTopics();
    const filtered = topics
      .map((t, idx) => ({ t, idx }))
      .filter(({ t }) => !filter || t.name.toLowerCase().includes(filter) || t.category.toLowerCase().includes(filter));

    if (filtered.length === 0) {
      listEl.innerHTML = '<div style="padding:12px;color:var(--text-muted);font-size:0.86rem;">No matching topics found.</div>';
      return;
    }

    listEl.innerHTML = filtered.map(({ t, idx }) => {
      const isDone = completed.includes(t.id);
      const isActive = idx === currentIndex;
      return `
        <button type="button" class="topic-item ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}" data-idx="${idx}">
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${idx + 1}. ${CodeLearnApp.escapeHtml(t.name)}</span>
          <span class="topic-status-dot">${isDone ? '✓' : (t.examImportant ? '★' : '')}</span>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('.topic-item').forEach(btn => {
      btn.addEventListener('click', () => {
        currentIndex = parseInt(btn.dataset.idx, 10);
        renderTopicList(document.getElementById('topicSearchInput')?.value.trim().toLowerCase() || '');
        renderCurrentTopic();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderCurrentTopic() {
    const area = document.getElementById('topicContentArea');
    if (!area || !topics.length) return;
    const t = topics[currentIndex];

    CodeLearnStorage.addRecentTopic({ id: t.id, name: t.name, lang: t.language });

    const completed = CodeLearnStorage.getCompletedTopics();
    const bookmarks = CodeLearnStorage.getBookmarks();
    const isDone = completed.includes(t.id);
    const isSaved = bookmarks.includes(t.id);

    area.innerHTML = `
      <div class="glass-card">
        <div class="topic-header-bar">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <span class="badge">${CodeLearnApp.escapeHtml(t.category)}</span>
              <span class="badge badge-purple">${CodeLearnApp.escapeHtml(t.difficulty)}</span>
              ${t.examImportant ? '<span class="badge badge-warning">★ Exam Important</span>' : ''}
            </div>
            <h1 style="font-size:clamp(1.4rem,2.4vw,2rem);font-weight:800;">${currentIndex + 1}. ${CodeLearnApp.escapeHtml(t.name)}</h1>
          </div>
          <div class="topic-action-bar">
            <button id="playAnimBtn" class="btn btn-sm btn-primary" type="button">▶ Play Animation</button>
            <a href="short-notes.html?lang=${t.language}&topic=${encodeURIComponent(t.id)}" class="btn btn-sm btn-secondary">📝 Open Short Notes</a>
            <a href="quiz.html?lang=${t.language}&topic=${encodeURIComponent(t.id)}" class="btn btn-sm btn-secondary">🎯 Topic Quiz (20)</a>
            <button id="markDoneBtn" class="btn btn-sm ${isDone ? 'btn-success' : 'btn-secondary'}" type="button">${isDone ? '✓ Completed' : 'Mark as Completed'}</button>
            <button id="bookmarkTopicBtn" class="btn btn-sm ${isSaved ? 'btn-warning' : 'btn-secondary'}" type="button">${isSaved ? '★ Bookmarked' : '☆ Bookmark'}</button>
          </div>
        </div>
      </div>

      <div class="glass-card">
        <h3 style="margin-bottom:8px;">Definition</h3>
        <p style="color:var(--text-secondary);font-size:1.02rem;">${CodeLearnApp.escapeHtml(t.definition)}</p>
        <h3 style="margin:16px 0 8px;">Detailed Explanation</h3>
        <p style="color:var(--text-secondary);">${CodeLearnApp.escapeHtml(t.explanation)}</p>
      </div>

      <div class="detail-grid">
        <div class="glass-card">
          <h3 style="margin-bottom:10px;">Important Points</h3>
          <ul class="styled-list">
            ${(t.importantPoints || []).map(p => `<li>${CodeLearnApp.escapeHtml(p)}</li>`).join('')}
          </ul>
        </div>
        <div class="glass-card">
          <h3 style="margin-bottom:10px;">Syntax</h3>
          <div class="code-block-wrap">
            <pre class="code-pre">${CodeLearnApp.highlightCode(t.syntax || '')}</pre>
          </div>
          <h3 style="margin:14px 0 6px;">Real-World Applications</h3>
          <p style="color:var(--text-secondary);font-size:0.92rem;">${CodeLearnApp.escapeHtml(t.applications || '')}</p>
        </div>
      </div>

      <div class="glass-card">
        <div class="code-block-wrap">
          <div class="code-block-header">
            <span>Code Example (${t.language.toUpperCase()})</span>
            <button id="copyCodeBtn" class="btn btn-sm btn-secondary" type="button">Copy Code</button>
          </div>
          <pre class="code-pre">${CodeLearnApp.highlightCode(t.codeExample || '')}</pre>
        </div>
        <h3 style="margin:16px 0 8px;">Expected Output</h3>
        <div class="output-box">${CodeLearnApp.escapeHtml(t.output || '')}</div>
        ${t.previewHtml ? `<h3 style="margin:16px 0 8px;">Live Visual Preview</h3><div class="glass-card" style="background:#ffffff;color:#0f172a;">${t.previewHtml}</div>` : ''}
      </div>

      <div class="detail-grid">
        <div class="glass-card">
          <h3 style="margin-bottom:10px;">Common Mistakes</h3>
          <ul class="styled-list">
            ${(t.commonMistakes || []).map(m => `<li>${CodeLearnApp.escapeHtml(m)}</li>`).join('')}
          </ul>
        </div>
        <div class="glass-card">
          <h3 style="margin-bottom:10px;">Practice Questions</h3>
          <ul class="styled-list">
            ${(t.practiceQuestions || []).map(q => `<li>${CodeLearnApp.escapeHtml(q)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <button id="prevTopicBtn" class="btn btn-secondary" type="button" ${currentIndex === 0 ? 'disabled' : ''}>← Previous Topic</button>
        <button id="nextTopicBtn" class="btn btn-primary" type="button" ${currentIndex === topics.length - 1 ? 'disabled' : ''}>Next Topic →</button>
      </div>
    `;

    document.getElementById('copyCodeBtn').addEventListener('click', () => CodeLearnApp.copyText(t.codeExample || '', 'Code copied!'));
    document.getElementById('playAnimBtn').addEventListener('click', () => CodeLearnAnimations.openForTopic(t));
    document.getElementById('markDoneBtn').addEventListener('click', () => {
      CodeLearnStorage.toggleCompletedTopic(t.id);
      renderTopicList(document.getElementById('topicSearchInput')?.value.trim().toLowerCase() || '');
      renderCurrentTopic();
      CodeLearnApp.showToast(isDone ? 'Removed from completed' : 'Marked as completed!');
    });
    document.getElementById('bookmarkTopicBtn').addEventListener('click', () => {
      CodeLearnStorage.toggleBookmark(t.id);
      renderCurrentTopic();
      CodeLearnApp.showToast(isSaved ? 'Bookmark removed' : 'Topic bookmarked!');
    });
    document.getElementById('prevTopicBtn').addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        renderTopicList('');
        renderCurrentTopic();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    document.getElementById('nextTopicBtn').addEventListener('click', () => {
      if (currentIndex < topics.length - 1) {
        currentIndex++;
        renderTopicList('');
        renderCurrentTopic();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
