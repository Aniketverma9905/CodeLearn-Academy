/* CodeLearn Academy - Handwritten Short Notes Controller */
(function () {
  let allTopics = [];
  let filteredTopics = [];
  let currentIndex = 0;
  let onePageMode = false;

  function init() {
    allTopics = CodeLearnApp.getAllTopics();

    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang') || 'all';
    const topicParam = params.get('topic');

    const langSelect = document.getElementById('notesLangFilter');
    const diffSelect = document.getElementById('notesDiffFilter');
    const examCheckbox = document.getElementById('notesExamFilter');
    const searchInput = document.getElementById('notesSearchInput');

    if (langSelect) langSelect.value = langParam;

    function applyFilters() {
      const lang = langSelect ? langSelect.value : 'all';
      const diff = diffSelect ? diffSelect.value : 'all';
      const examOnly = examCheckbox ? examCheckbox.checked : false;
      const q = searchInput ? searchInput.value.trim().toLowerCase() : '';

      filteredTopics = allTopics.filter(t => {
        if (lang !== 'all' && t.language !== lang) return false;
        if (diff !== 'all' && t.difficulty !== diff) return false;
        if (examOnly && !t.examImportant) return false;
        if (q && !t.name.toLowerCase().includes(q) && !t.definition.toLowerCase().includes(q)) return false;
        return true;
      });

      currentIndex = 0;
      if (topicParam) {
        const idx = filteredTopics.findIndex(t => t.id === topicParam);
        if (idx !== -1) currentIndex = idx;
      }
      render();
    }

    [langSelect, diffSelect, examCheckbox].forEach(el => el && el.addEventListener('change', applyFilters));
    if (searchInput) searchInput.addEventListener('input', applyFilters);

    const onePageBtn = document.getElementById('onePageModeBtn');
    if (onePageBtn) {
      onePageBtn.addEventListener('click', () => {
        onePageMode = !onePageMode;
        onePageBtn.textContent = onePageMode ? '📖 Notebook Page Mode' : '🗂️ One-Page Revision Mode';
        render();
      });
    }

    const printBtn = document.getElementById('printNotesBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    applyFilters();
  }

  function render() {
    const container = document.getElementById('notebookStage');
    if (!container) return;

    if (!filteredTopics.length) {
      container.innerHTML = `<div class="glass-card"><h3>No short notes match your filter.</h3><p style="color:var(--text-muted);">Try clearing the search or selecting All Languages.</p></div>`;
      return;
    }

    if (onePageMode) {
      container.innerHTML = `<div class="revision-grid">
        ${filteredTopics.slice(0, 30).map((t, idx) => {
          const n = window.CodeLearnData.getShortNoteForTopic(t);
          return `<div class="glass-card" style="border-left:4px solid var(--accent-blue);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="badge">${t.language.toUpperCase()}</span>
              ${n.examImportant ? '<span class="exam-star">★</span>' : ''}
            </div>
            <h3 style="margin-bottom:6px;">${idx + 1}. ${CodeLearnApp.escapeHtml(n.heading)}</h3>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:8px;">${CodeLearnApp.escapeHtml(n.shortDefinition)}</p>
            <div class="syntax-box" style="font-size:0.78rem;">${CodeLearnApp.escapeHtml(n.syntax)}</div>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }

    const t = filteredTopics[currentIndex];
    const n = window.CodeLearnData.getShortNoteForTopic(t);
    const bookmarks = CodeLearnStorage.getBookmarks();
    const revised = CodeLearnStorage.getRevisedNotes();
    const isBookmarked = bookmarks.includes(t.id);
    const isRevised = revised.includes(t.id);

    container.innerHTML = `
      <div class="notebook-controls no-print" style="justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="prevNoteBtn" class="btn btn-sm btn-secondary" type="button" ${currentIndex === 0 ? 'disabled' : ''}>← Previous Page</button>
          <button id="nextNoteBtn" class="btn btn-sm btn-primary" type="button" ${currentIndex === filteredTopics.length - 1 ? 'disabled' : ''}>Next Page →</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="noteRevisedBtn" class="btn btn-sm ${isRevised ? 'btn-success' : 'btn-secondary'}" type="button">${isRevised ? '✓ Revised' : 'Mark as Revised'}</button>
          <button id="noteBookmarkBtn" class="btn btn-sm ${isBookmarked ? 'btn-warning' : 'btn-secondary'}" type="button">${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}</button>
          <a href="course.html?lang=${t.language}&topic=${encodeURIComponent(t.id)}" class="btn btn-sm btn-ghost">Full Lesson →</a>
        </div>
      </div>

      <article class="notebook-paper page-turn">
        <div class="notebook-page-num">Page ${currentIndex + 1} / ${filteredTopics.length}</div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <h2 class="handwritten-title">${CodeLearnApp.escapeHtml(n.heading)}</h2>
          ${n.examImportant ? '<span class="exam-star" title="Exam Important Topic">★ Exam Important</span>' : ''}
        </div>

        <p><strong class="ink-blue">1. Short Definition:</strong> <span class="ink-highlight">${CodeLearnApp.escapeHtml(n.shortDefinition)}</span></p>

        <div style="margin:10px 0;">
          <strong class="ink-blue">2. Key Points:</strong>
          <ul style="padding-left:24px;">
            ${n.importantPoints.map(p => `<li>➔ ${CodeLearnApp.escapeHtml(p)}</li>`).join('')}
          </ul>
        </div>

        <div><strong class="ink-blue">3. Syntax Box:</strong></div>
        <div class="syntax-box">${CodeLearnApp.escapeHtml(n.syntax)}</div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin:10px 0;">
          <div>
            <strong class="ink-blue">4. Simple Code Example:</strong>
            <div class="syntax-box" style="border-style:solid;border-color:#64748b;">${CodeLearnApp.escapeHtml(n.example)}</div>
          </div>
          <div>
            <strong class="ink-blue">5. Expected Output:</strong>
            <div class="syntax-box" style="border-color:#16a34a;background:rgba(22,163,74,0.08);">${CodeLearnApp.escapeHtml(n.output)}</div>
          </div>
        </div>

        <div><strong class="ink-blue">6. Hand-Drawn Concept Diagram:</strong></div>
        <div class="hand-diagram">${n.diagramSvg}</div>

        <div class="sticky-note">
          <strong>💡 Memory Trick &amp; Quick Revision Tip:</strong><br>
          ${CodeLearnApp.escapeHtml(n.memoryTrick)}<br>
          <em>Tip:</em> ${CodeLearnApp.escapeHtml(n.revisionTip)}
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:10px;">
          <div>
            <strong class="ink-blue">7. Important Exam Questions:</strong>
            <ul style="padding-left:22px;">
              ${n.examQuestions.map(q => `<li>${CodeLearnApp.escapeHtml(q)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <strong style="color:#dc2626;">8. Common Mistakes to Avoid:</strong>
            <ul style="padding-left:22px;">
              ${n.commonMistakes.map(m => `<li>⚠ ${CodeLearnApp.escapeHtml(m)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </article>
    `;

    document.getElementById('prevNoteBtn').addEventListener('click', () => {
      if (currentIndex > 0) { currentIndex--; render(); }
    });
    document.getElementById('nextNoteBtn').addEventListener('click', () => {
      if (currentIndex < filteredTopics.length - 1) { currentIndex++; render(); }
    });
    document.getElementById('noteRevisedBtn').addEventListener('click', () => {
      CodeLearnStorage.toggleRevisedNote(t.id);
      render();
      CodeLearnApp.showToast(isRevised ? 'Unmarked revised' : 'Marked as revised!');
    });
    document.getElementById('noteBookmarkBtn').addEventListener('click', () => {
      CodeLearnStorage.toggleBookmark(t.id);
      render();
      CodeLearnApp.showToast(isBookmarked ? 'Bookmark removed' : 'Note bookmarked!');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
