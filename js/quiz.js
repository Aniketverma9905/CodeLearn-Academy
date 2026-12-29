/* CodeLearn Academy - MCQ Quiz System */
(function () {
  let currentLang = 'python';
  let currentTopicId = 'all';
  let questions = [];
  let currentIdx = 0;
  let userAnswers = {};
  let submitted = false;

  function init() {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang');
    const topicParam = params.get('topic');
    if (langParam && CodeLearnApp.LANGUAGES.some(l => l.id === langParam)) {
      currentLang = langParam;
    }
    if (topicParam) {
      currentTopicId = topicParam;
    }
    renderLangSelector();
    renderTopicSelector();
    startQuiz(currentLang, currentTopicId);
    renderHistory();
  }

  function renderLangSelector() {
    const wrap = document.getElementById('quizLangTabs');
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
        currentTopicId = 'all';
        renderLangSelector();
        renderTopicSelector();
        startQuiz(currentLang, currentTopicId);
      });
    });
  }

  function renderTopicSelector() {
    const sel = document.getElementById('quizTopicSelect');
    if (!sel) return;
    const topics = CodeLearnApp.getAllTopicsByLang(currentLang);
    sel.innerHTML = `<option value="all">All ${currentLang.toUpperCase()} Topics (20 MCQs)</option>` +
      topics.map((t, i) => `<option value="${t.id}">${i + 1}. ${CodeLearnApp.escapeHtml(t.name)} (20 MCQs)</option>`).join('');
    if (topics.some(t => t.id === currentTopicId)) {
      sel.value = currentTopicId;
    } else {
      currentTopicId = 'all';
      sel.value = 'all';
    }
    sel.onchange = () => {
      currentTopicId = sel.value;
      startQuiz(currentLang, currentTopicId);
    };
  }

  function startQuiz(lang, topicId) {
    const getter = window.CodeLearnData && window.CodeLearnData.getTopicQuiz;
    const bank = (window.CodeLearnData && window.CodeLearnData.quizData) || {};
    questions = getter ? getter(lang, topicId) : (bank[lang] || []);
    currentIdx = 0;
    userAnswers = {};
    submitted = false;
    renderQuestion();
  }

  function renderQuestion() {
    const stage = document.getElementById('quizStage');
    if (!stage || !questions.length) return;

    if (submitted) {
      renderResults(stage);
      return;
    }

    const q = questions[currentIdx];
    const pct = Math.round(((currentIdx + 1) / questions.length) * 100);
    const selected = userAnswers[currentIdx];

    stage.innerHTML = `
      <div class="glass-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <span class="badge">${currentLang.toUpperCase()} Quiz • Question ${currentIdx + 1} of ${questions.length}</span>
          <span class="badge badge-purple">${q.difficulty}</span>
        </div>
        <div class="progress-track" style="margin-bottom:18px;"><div class="progress-fill" style="width:${pct}%;"></div></div>
        <h2 style="font-size:1.2rem;margin-bottom:16px;">${CodeLearnApp.escapeHtml(q.question)}</h2>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
          ${q.options.map((opt, idx) => {
            const isSel = selected === idx;
            return `<button type="button" class="btn ${isSel ? 'btn-primary' : 'btn-secondary'} quiz-opt-btn" data-opt="${idx}" style="justify-content:flex-start;text-align:left;white-space:normal;">
              <strong>${String.fromCharCode(65 + idx)}.</strong> ${CodeLearnApp.escapeHtml(opt)}
            </button>`;
          }).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <button id="quizPrevBtn" class="btn btn-secondary" type="button" ${currentIdx === 0 ? 'disabled' : ''}>← Previous</button>
          <div style="display:flex;gap:8px;">
            ${currentIdx < questions.length - 1
              ? '<button id="quizNextBtn" class="btn btn-primary" type="button">Next Question →</button>'
              : '<button id="quizSubmitBtn" class="btn btn-success" type="button">Submit Quiz ✓</button>'}
          </div>
        </div>
      </div>
    `;

    stage.querySelectorAll('.quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        userAnswers[currentIdx] = parseInt(btn.dataset.opt, 10);
        renderQuestion();
      });
    });

    const prevBtn = document.getElementById('quizPrevBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => { currentIdx--; renderQuestion(); });

    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => { currentIdx++; renderQuestion(); });

    const submitBtn = document.getElementById('quizSubmitBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        submitted = true;
        let score = 0;
        questions.forEach((item, i) => {
          if (userAnswers[i] === item.answer) score++;
        });
        const percent = Math.round((score / questions.length) * 100);
        CodeLearnStorage.saveQuizResult({ language: currentLang, score, total: questions.length, percent });
        renderQuestion();
        renderHistory();
      });
    }
  }

  function renderResults(stage) {
    let score = 0;
    questions.forEach((q, i) => { if (userAnswers[i] === q.answer) score++; });
    const percent = Math.round((score / questions.length) * 100);

    stage.innerHTML = `
      <div class="glass-card" style="margin-bottom:20px;text-align:center;">
        <span class="badge badge-success">Quiz Completed!</span>
        <h2 style="font-size:2rem;margin:10px 0;">Score: ${score} / ${questions.length} (${percent}%)</h2>
        <p style="color:var(--text-secondary);margin-bottom:16px;">Correct: ${score} • Incorrect / Unanswered: ${questions.length - score}</p>
        <button id="retryQuizBtn" class="btn btn-primary" type="button">↻ Retry Quiz</button>
      </div>
      ${questions.map((q, i) => {
        const chosen = userAnswers[i];
        const isRight = chosen === q.answer;
        return `<div class="glass-card" style="margin-bottom:12px;border-left:4px solid ${isRight ? 'var(--success)' : 'var(--danger)'};">
          <div style="font-weight:700;margin-bottom:6px;">Q${i + 1}. ${CodeLearnApp.escapeHtml(q.question)}</div>
          <div style="font-size:0.88rem;margin-bottom:4px;">Your Answer: <strong>${chosen !== undefined ? CodeLearnApp.escapeHtml(q.options[chosen]) : 'Not answered'}</strong> ${isRight ? '✅' : '❌'}</div>
          ${!isRight ? `<div style="font-size:0.88rem;color:var(--success);margin-bottom:4px;">Correct Answer: <strong>${CodeLearnApp.escapeHtml(q.options[q.answer])}</strong></div>` : ''}
          <div style="font-size:0.85rem;color:var(--text-muted);">Explanation: ${CodeLearnApp.escapeHtml(q.explanation)}</div>
        </div>`;
      }).join('')}
    `;

    document.getElementById('retryQuizBtn').addEventListener('click', () => startQuiz(currentLang, currentTopicId));
  }

  function renderHistory() {
    const histEl = document.getElementById('quizHistoryList');
    if (!histEl) return;
    const hist = CodeLearnStorage.getQuizHistory();
    histEl.innerHTML = hist.length
      ? hist.slice(0, 8).map(h => `
        <div class="activity-item">
          <span><strong>${h.language.toUpperCase()}</strong> • ${new Date(h.date).toLocaleDateString()}</span>
          <span class="badge badge-success">${h.score}/${h.total} (${h.percent}%)</span>
        </div>`).join('')
      : '<p style="color:var(--text-muted);font-size:0.88rem;">Complete a quiz to save your score history.</p>';
  }

  document.addEventListener('DOMContentLoaded', init);
})();
