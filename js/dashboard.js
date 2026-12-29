/* CodeLearn Academy - Student Dashboard Controller */
(function () {
  function init() {
    const session = CodeLearnStorage.getSession();
    const studentName = session && session.name ? session.name : 'Guest Student';

    const nameEl = document.getElementById('dashStudentName');
    if (nameEl) nameEl.textContent = studentName;

    const allTopics = CodeLearnApp.getAllTopics();
    const completed = CodeLearnStorage.getCompletedTopics();
    const bookmarks = CodeLearnStorage.getBookmarks();
    const revised = CodeLearnStorage.getRevisedNotes();
    const recent = CodeLearnStorage.getRecentTopics();
    const quizzes = CodeLearnStorage.getQuizHistory();
    const streak = CodeLearnStorage.getStreak();

    const totalCount = allTopics.length;
    const completedCount = completed.length;
    const pendingCount = Math.max(0, totalCount - completedCount);

    setText('statCompleted', completedCount);
    setText('statPending', pendingCount);
    setText('statRevised', revised.length);
    setText('statStreak', `${streak.count || 1} Day(s)`);

    // Course Progress Bars
    const progWrap = document.getElementById('dashCourseProgress');
    if (progWrap) {
      progWrap.innerHTML = CodeLearnApp.LANGUAGES.map(lang => {
        const langTopics = CodeLearnApp.getAllTopicsByLang(lang.id);
        const done = langTopics.filter(t => completed.includes(t.id)).length;
        const pct = langTopics.length ? Math.round((done / langTopics.length) * 100) : 0;
        return `
          <div style="margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <div style="display:flex;align-items:center;gap:8px;font-weight:600;">
                <img src="${lang.logo}" alt="${lang.shortName}" style="width:22px;height:22px;">
                ${lang.name}
              </div>
              <span style="font-size:0.84rem;color:var(--text-muted);">${done}/${langTopics.length} (${pct}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          </div>
        `;
      }).join('');
    }

    // Quiz History
    const quizEl = document.getElementById('dashQuizScores');
    if (quizEl) {
      quizEl.innerHTML = quizzes.length
        ? quizzes.slice(0, 6).map(q => `
          <div class="activity-item">
            <span><strong>${q.language.toUpperCase()}</strong> Quiz</span>
            <span class="badge badge-success">${q.score}/${q.total} (${q.percent}%)</span>
          </div>`).join('')
        : '<p style="color:var(--text-muted);font-size:0.9rem;">No quizzes taken yet. <a href="quiz.html" style="color:var(--accent-blue);font-weight:600;">Take a Quiz →</a></p>';
    }

    // Bookmarked Topics
    const bmEl = document.getElementById('dashBookmarks');
    if (bmEl) {
      const bmTopics = allTopics.filter(t => bookmarks.includes(t.id));
      bmEl.innerHTML = bmTopics.length
        ? bmTopics.slice(0, 8).map(t => `
          <a href="course.html?lang=${t.language}&topic=${encodeURIComponent(t.id)}" class="activity-item">
            <span>★ ${CodeLearnApp.escapeHtml(t.name)}</span>
            <span class="badge">${t.language.toUpperCase()}</span>
          </a>`).join('')
        : '<p style="color:var(--text-muted);font-size:0.9rem;">No bookmarked topics yet.</p>';
    }

    // Recent Activity
    const recEl = document.getElementById('dashRecentActivity');
    if (recEl) {
      recEl.innerHTML = recent.length
        ? recent.slice(0, 6).map(r => `
          <a href="course.html?lang=${r.lang}&topic=${encodeURIComponent(r.id)}" class="activity-item">
            <span>${CodeLearnApp.escapeHtml(r.name)}</span>
            <span class="badge badge-purple">${r.lang.toUpperCase()}</span>
          </a>`).join('')
        : '<p style="color:var(--text-muted);font-size:0.9rem;">Start exploring a course to see your history here.</p>';
    }

    // Completion Badges
    const badgeEl = document.getElementById('dashBadges');
    if (badgeEl) {
      const badges = [];
      if (completedCount >= 1) badges.push('🚀 First Topic Completed');
      if (completedCount >= 10) badges.push('🔥 10+ Topics Mastered');
      if (revised.length >= 5) badges.push('📝 Revision Pro');
      if (quizzes.some(q => q.percent >= 80)) badges.push('🏆 Quiz Champion (80%+)');
      badgeEl.innerHTML = badges.length
        ? badges.map(b => `<span class="badge badge-success">${b}</span>`).join(' ')
        : '<span class="badge">🌱 New Learner — Complete a topic to earn badges!</span>';
    }
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
