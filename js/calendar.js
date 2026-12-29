/* CodeLearn Academy - Study Calendar Controller */
(function () {
  let viewDate = new Date();
  let selectedDateStr = new Date().toISOString().slice(0, 10);
  let editingId = null;

  function init() {
    const prevBtn = document.getElementById('calPrevMonth');
    const nextBtn = document.getElementById('calNextMonth');
    const form = document.getElementById('calTaskForm');

    if (prevBtn) prevBtn.addEventListener('click', () => { viewDate.setMonth(viewDate.getMonth() - 1); renderCalendar(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { viewDate.setMonth(viewDate.getMonth() + 1); renderCalendar(); });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('calTaskTitle').value.trim();
        const type = document.getElementById('calTaskType').value;
        if (!title) return;

        const tasks = CodeLearnStorage.getCalendarTasks();
        if (editingId) {
          const idx = tasks.findIndex(t => t.id === editingId);
          if (idx !== -1) {
            tasks[idx].title = title;
            tasks[idx].type = type;
          }
          editingId = null;
          document.getElementById('calSubmitBtn').textContent = 'Add Study Task';
        } else {
          tasks.push({
            id: 'task-' + Date.now(),
            date: selectedDateStr,
            title,
            type,
            done: false
          });
        }
        CodeLearnStorage.saveCalendarTasks(tasks);
        document.getElementById('calTaskTitle').value = '';
        renderCalendar();
        renderTasksForSelectedDate();
        CodeLearnApp.showToast('Study schedule updated!');
      });
    }

    renderCalendar();
    renderTasksForSelectedDate();
  }

  function renderCalendar() {
    const label = document.getElementById('calMonthLabel');
    const grid = document.getElementById('calGrid');
    if (!grid || !label) return;

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    label.textContent = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayStr = new Date().toISOString().slice(0, 10);
    const tasks = CodeLearnStorage.getCalendarTasks();

    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    let html = weekdays.map(d => `<div class="calendar-weekday">${d}</div>`).join('');

    for (let i = 0; i < firstDay; i++) {
      html += '<div></div>';
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayTasks = tasks.filter(t => t.date === dateStr);
      const isToday = dateStr === todayStr;
      const isSel = dateStr === selectedDateStr;
      html += `
        <div class="calendar-day ${isToday ? 'today' : ''} ${isSel ? 'selected' : ''}" data-date="${dateStr}">
          <div class="calendar-day-num">${d}</div>
          ${dayTasks.length ? `<div class="calendar-task-dot">${dayTasks.length} task${dayTasks.length > 1 ? 's' : ''}</div>` : ''}
        </div>
      `;
    }

    grid.innerHTML = html;
    grid.querySelectorAll('.calendar-day').forEach(cell => {
      cell.addEventListener('click', () => {
        selectedDateStr = cell.dataset.date;
        renderCalendar();
        renderTasksForSelectedDate();
      });
    });
  }

  function renderTasksForSelectedDate() {
    const label = document.getElementById('calSelectedDateLabel');
    const list = document.getElementById('calTaskList');
    if (!list) return;
    if (label) label.textContent = `Tasks for ${selectedDateStr}`;

    const tasks = CodeLearnStorage.getCalendarTasks();
    const dayTasks = tasks.filter(t => t.date === selectedDateStr);

    if (!dayTasks.length) {
      list.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">No study tasks scheduled for this date. Add one above!</p>';
      return;
    }

    list.innerHTML = dayTasks.map(t => `
      <div class="activity-item" style="flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:8px;">
          <input type="checkbox" ${t.done ? 'checked' : ''} data-toggle="${t.id}">
          <span style="${t.done ? 'text-decoration:line-through;opacity:0.6;' : ''}"><strong>[${CodeLearnApp.escapeHtml(t.type)}]</strong> ${CodeLearnApp.escapeHtml(t.title)}</span>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-sm btn-secondary" data-edit="${t.id}">Edit</button>
          <button type="button" class="btn btn-sm btn-ghost" data-del="${t.id}" style="color:var(--danger);">Delete</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('[data-toggle]').forEach(cb => {
      cb.addEventListener('change', () => {
        const all = CodeLearnStorage.getCalendarTasks();
        const item = all.find(x => x.id === cb.dataset.toggle);
        if (item) item.done = cb.checked;
        CodeLearnStorage.saveCalendarTasks(all);
        renderTasksForSelectedDate();
      });
    });

    list.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const all = CodeLearnStorage.getCalendarTasks();
        const item = all.find(x => x.id === btn.dataset.edit);
        if (item) {
          editingId = item.id;
          document.getElementById('calTaskTitle').value = item.title;
          document.getElementById('calTaskType').value = item.type;
          document.getElementById('calSubmitBtn').textContent = 'Update Task';
        }
      });
    });

    list.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const filtered = CodeLearnStorage.getCalendarTasks().filter(x => x.id !== btn.dataset.del);
        CodeLearnStorage.saveCalendarTasks(filtered);
        renderCalendar();
        renderTasksForSelectedDate();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
