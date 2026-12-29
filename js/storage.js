/* CodeLearn Academy - LocalStorage State Manager */
window.CodeLearnStorage = (function () {
  const KEYS = {
    USERS: 'cla_users',
    SESSION: 'cla_session',
    THEME: 'cla_theme',
    PROGRESS: 'cla_progress',
    BOOKMARKS: 'cla_bookmarks',
    REVISED: 'cla_revised_notes',
    RECENT: 'cla_recent_topics',
    QUIZZES: 'cla_quiz_history',
    CALENDAR: 'cla_calendar_tasks',
    STREAK: 'cla_study_streak'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function getUserKey(baseKey) {
    const session = getSession();
    const user = session && session.name ? session.name.toLowerCase().replace(/\s+/g, '_') : 'guest';
    return `${baseKey}_${user}`;
  }

  function getSession() {
    return readJSON(KEYS.SESSION, null);
  }

  function setSession(userObj) {
    writeJSON(KEYS.SESSION, userObj);
  }

  function clearSession() {
    localStorage.removeItem(KEYS.SESSION);
  }

  function getUsers() {
    return readJSON(KEYS.USERS, []);
  }

  function saveUsers(users) {
    writeJSON(KEYS.USERS, users);
  }

  function getTheme() {
    return localStorage.getItem(KEYS.THEME) || 'light';
  }

  function setTheme(theme) {
    localStorage.setItem(KEYS.THEME, theme);
  }

  function getCompletedTopics() {
    return readJSON(getUserKey(KEYS.PROGRESS), []);
  }

  function toggleCompletedTopic(topicId) {
    const list = getCompletedTopics();
    const idx = list.indexOf(topicId);
    if (idx === -1) {
      list.push(topicId);
      recordStudyActivity();
    } else {
      list.splice(idx, 1);
    }
    writeJSON(getUserKey(KEYS.PROGRESS), list);
    return list;
  }

  function getBookmarks() {
    return readJSON(getUserKey(KEYS.BOOKMARKS), []);
  }

  function toggleBookmark(topicId) {
    const list = getBookmarks();
    const idx = list.indexOf(topicId);
    if (idx === -1) {
      list.push(topicId);
    } else {
      list.splice(idx, 1);
    }
    writeJSON(getUserKey(KEYS.BOOKMARKS), list);
    return list;
  }

  function getRevisedNotes() {
    return readJSON(getUserKey(KEYS.REVISED), []);
  }

  function toggleRevisedNote(topicId) {
    const list = getRevisedNotes();
    const idx = list.indexOf(topicId);
    if (idx === -1) {
      list.push(topicId);
      recordStudyActivity();
    } else {
      list.splice(idx, 1);
    }
    writeJSON(getUserKey(KEYS.REVISED), list);
    return list;
  }

  function getRecentTopics() {
    return readJSON(getUserKey(KEYS.RECENT), []);
  }

  function addRecentTopic(entry) {
    if (!entry || !entry.id) return;
    let list = getRecentTopics().filter(item => item.id !== entry.id);
    list.unshift({
      id: entry.id,
      name: entry.name || 'Topic',
      lang: entry.lang || 'python',
      viewedAt: new Date().toISOString()
    });
    list = list.slice(0, 12);
    writeJSON(getUserKey(KEYS.RECENT), list);
  }

  function getQuizHistory() {
    return readJSON(getUserKey(KEYS.QUIZZES), []);
  }

  function saveQuizResult(result) {
    const list = getQuizHistory();
    list.unshift({
      ...result,
      date: new Date().toISOString()
    });
    writeJSON(getUserKey(KEYS.QUIZZES), list.slice(0, 30));
    recordStudyActivity();
  }

  function getCalendarTasks() {
    return readJSON(getUserKey(KEYS.CALENDAR), []);
  }

  function saveCalendarTasks(tasks) {
    writeJSON(getUserKey(KEYS.CALENDAR), tasks);
  }

  function getStreak() {
    return readJSON(getUserKey(KEYS.STREAK), { count: 1, lastDate: new Date().toISOString().slice(0, 10) });
  }

  function recordStudyActivity() {
    const today = new Date().toISOString().slice(0, 10);
    const streak = getStreak();
    if (streak.lastDate === today) return streak;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const newCount = streak.lastDate === yesterday ? (streak.count || 0) + 1 : 1;
    const updated = { count: newCount, lastDate: today };
    writeJSON(getUserKey(KEYS.STREAK), updated);
    return updated;
  }

  return {
    getSession,
    setSession,
    clearSession,
    getUsers,
    saveUsers,
    getTheme,
    setTheme,
    getCompletedTopics,
    toggleCompletedTopic,
    getBookmarks,
    toggleBookmark,
    getRevisedNotes,
    toggleRevisedNote,
    getRecentTopics,
    addRecentTopic,
    getQuizHistory,
    saveQuizResult,
    getCalendarTasks,
    saveCalendarTasks,
    getStreak,
    recordStudyActivity
  };
})();
