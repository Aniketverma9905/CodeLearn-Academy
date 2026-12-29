/* CodeLearn Academy - Interactive Concept Animation Player */
window.CodeLearnAnimations = (function () {
  let currentAnim = null;
  let stepIndex = 0;
  let timer = null;
  let speed = 1;

  function ensureModal() {
    let modal = document.getElementById('animModalBackdrop');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'animModalBackdrop';
    modal.className = 'animation-modal-backdrop';
    modal.innerHTML = `
      <div class="animation-player-card" role="dialog" aria-modal="true">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <span class="badge">Interactive Concept Animation</span>
            <h2 id="animTitle" style="margin-top:6px;font-size:1.25rem;"></h2>
          </div>
          <button id="animCloseBtn" class="icon-btn" type="button" title="Close">✕</button>
        </div>
        <div class="progress-track"><div id="animProgressFill" class="progress-fill"></div></div>
        <div class="anim-stage-grid">
          <div class="anim-canvas-box">
            <div id="animVisualRow" class="anim-visual-row"></div>
            <div id="animStepExplain" style="text-align:center;font-size:0.95rem;font-weight:500;"></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="code-block-wrap">
              <div class="code-block-header"><span>Highlighted Code</span><span id="animStepCounter">Step 1/1</span></div>
              <div id="animCodeLines" style="padding:10px 8px;overflow-x:auto;"></div>
            </div>
            <div>
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Current Variable Values</div>
              <div id="animVarsTable" class="anim-vars-table"></div>
            </div>
            <div>
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Expected Output</div>
              <div id="animOutputBox" class="output-box" style="min-height:40px;">(waiting...)</div>
            </div>
          </div>
        </div>
        <div class="anim-controls-bar">
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button id="animPrevBtn" class="btn btn-sm btn-secondary" type="button">⏮ Prev</button>
            <button id="animPlayBtn" class="btn btn-sm btn-primary" type="button">▶ Play</button>
            <button id="animPauseBtn" class="btn btn-sm btn-secondary" type="button">⏸ Pause</button>
            <button id="animNextBtn" class="btn btn-sm btn-secondary" type="button">Next ⏭</button>
            <button id="animRestartBtn" class="btn btn-sm btn-ghost" type="button">↺ Restart</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <label for="animSpeedSelect" style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">Speed:</label>
            <select id="animSpeedSelect" class="form-input" style="width:auto;padding:5px 10px;font-size:0.84rem;">
              <option value="0.5">0.5x</option>
              <option value="1" selected>1x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2x</option>
            </select>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('animCloseBtn').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.getElementById('animPrevBtn').addEventListener('click', prevStep);
    document.getElementById('animNextBtn').addEventListener('click', nextStep);
    document.getElementById('animPlayBtn').addEventListener('click', play);
    document.getElementById('animPauseBtn').addEventListener('click', pause);
    document.getElementById('animRestartBtn').addEventListener('click', restart);
    document.getElementById('animSpeedSelect').addEventListener('change', (e) => {
      speed = parseFloat(e.target.value) || 1;
      if (timer) {
        pause();
        play();
      }
    });

    return modal;
  }

  function renderStep() {
    if (!currentAnim) return;
    const steps = currentAnim.steps || [];
    const s = steps[stepIndex] || steps[0];
    const total = steps.length;

    document.getElementById('animTitle').textContent = currentAnim.title;
    document.getElementById('animStepCounter').textContent = `Step ${stepIndex + 1} / ${total}`;
    document.getElementById('animProgressFill').style.width = `${((stepIndex + 1) / total) * 100}%`;
    document.getElementById('animStepExplain').textContent = s.explanation || '';

    const visualRow = document.getElementById('animVisualRow');
    visualRow.innerHTML = (s.nodes || []).map(n => {
      const cls = ['anim-node', n.active ? 'active' : '', n.found ? 'found' : '', n.dim ? 'dim' : ''].filter(Boolean).join(' ');
      return `<div style="display:flex;flex-direction:column;align-items:center;">
        <div class="${cls}">${CodeLearnApp.escapeHtml(n.label)}</div>
        ${n.pointer ? `<div class="anim-pointer-tag">▲ ${CodeLearnApp.escapeHtml(n.pointer)}</div>` : ''}
      </div>`;
    }).join('');

    const codeLinesEl = document.getElementById('animCodeLines');
    codeLinesEl.innerHTML = (currentAnim.code || []).map((line, idx) => {
      const hl = idx === s.line ? 'highlighted' : '';
      return `<div class="anim-code-line ${hl}">${CodeLearnApp.escapeHtml(line)}</div>`;
    }).join('');

    const varsEl = document.getElementById('animVarsTable');
    const vars = s.vars || {};
    const keys = Object.keys(vars);
    varsEl.innerHTML = keys.length
      ? keys.map(k => `<span class="anim-var-pill">${CodeLearnApp.escapeHtml(k)} = ${CodeLearnApp.escapeHtml(String(vars[k]))}</span>`).join('')
      : '<span style="font-size:0.82rem;color:var(--text-muted);">No active variables</span>';

    document.getElementById('animOutputBox').textContent = s.output || '(running...)';
  }

  function play() {
    if (!currentAnim) return;
    pause();
    const interval = Math.round(1400 / speed);
    timer = setInterval(() => {
      if (stepIndex < currentAnim.steps.length - 1) {
        stepIndex++;
        renderStep();
      } else {
        pause();
      }
    }, interval);
  }

  function pause() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function restart() {
    pause();
    stepIndex = 0;
    renderStep();
  }

  function nextStep() {
    pause();
    if (currentAnim && stepIndex < currentAnim.steps.length - 1) {
      stepIndex++;
      renderStep();
    }
  }

  function prevStep() {
    pause();
    if (currentAnim && stepIndex > 0) {
      stepIndex--;
      renderStep();
    }
  }

  function openForTopic(topic) {
    ensureModal();
    currentAnim = window.CodeLearnData.getAnimationForTopic(topic);
    stepIndex = 0;
    renderStep();
    document.getElementById('animModalBackdrop').classList.add('open');
  }

  function openByKey(key) {
    ensureModal();
    const anims = window.CodeLearnData.animations || {};
    currentAnim = anims[key] || anims['py-variables'];
    stepIndex = 0;
    renderStep();
    document.getElementById('animModalBackdrop').classList.add('open');
  }

  function close() {
    pause();
    const modal = document.getElementById('animModalBackdrop');
    if (modal) modal.classList.remove('open');
  }

  return { openForTopic, openByKey, close };
})();
