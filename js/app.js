/* CodeLearn Academy - Shared App Shell, Theme, Navigation & Helpers */
window.CodeLearnApp = (function () {
  const LANGUAGES = [
    {
      id: 'html',
      name: 'HTML5',
      shortName: 'HTML',
      logo: 'assets/logos/html5.svg',
      level: 'Beginner',
      description: 'Structure modern web pages with semantic tags, forms, media, SVG, Canvas, and SEO basics.'
    },
    {
      id: 'css',
      name: 'CSS3',
      shortName: 'CSS',
      logo: 'assets/logos/css3.svg',
      level: 'Beginner to Intermediate',
      description: 'Style responsive layouts with Box Model, Flexbox, Grid, Animations, Variables, and Media Queries.'
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      shortName: 'JavaScript',
      logo: 'assets/logos/javascript.svg',
      level: 'Beginner to Advanced',
      description: 'Build interactive web apps using ES6+, DOM, Events, Closures, Promises, Async/Await, and Fetch.'
    },
    {
      id: 'python',
      name: 'Python',
      shortName: 'Python',
      logo: 'assets/logos/python.svg',
      level: 'Beginner to Advanced',
      description: 'Complete 150-topic B.Tech Python curriculum from fundamentals & OOP to File Handling & Data Science.'
    },
    {
      id: 'java',
      name: 'Java',
      shortName: 'Java',
      logo: 'assets/logos/java.svg',
      level: 'Beginner to Advanced',
      description: 'Master JVM, OOP, Exception Handling, Multithreading, Collections Framework, Generics & Lambdas.'
    }
  ];

  function getAllTopicsByLang(langId) {
    const data = window.CodeLearnData || {};
    const map = {
      python: data.pythonTopics || [],
      html: data.htmlTopics || [],
      css: data.cssTopics || [],
      javascript: data.javascriptTopics || [],
      java: data.javaTopics || []
    };
    return map[langId] || [];
  }

  function getAllTopics() {
    return [
      ...getAllTopicsByLang('html'),
      ...getAllTopicsByLang('css'),
      ...getAllTopicsByLang('javascript'),
      ...getAllTopicsByLang('python'),
      ...getAllTopicsByLang('java')
    ];
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    CodeLearnStorage.setTheme(theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
  }

  function toggleTheme() {
    const current = CodeLearnStorage.getTheme();
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightCode(code) {
    const safe = escapeHtml(code);
    const tokenRegex = /(#.*$|\/\/.*$)|(&quot;.*?&quot;|"[^"\n]*"|'[^'\n]*')|\b(def|class|return|if|elif|else|for|while|break|continue|pass|import|from|as|try|except|finally|raise|with|lambda|async|await|yield|in|is|not|and|or|True|False|None|function|const|let|var|new|this|super|extends|public|private|protected|static|void|int|double|float|boolean|char|String|System|print|println|console|document|window)\b|\b(\d+(?:\.\d+)?)\b/gm;
    return safe.replace(tokenRegex, (match, com, str, kw, num) => {
      if (com) return `<span class="tok-com">${com}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return match;
    });
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(label || 'Copied to clipboard!');
      }).catch(() => {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(label || 'Copied to clipboard!');
  }

  function renderNavbar(activePage) {
    const header = document.getElementById('appNavbar');
    if (!header) return;

    const session = CodeLearnStorage.getSession();
    const studentName = session && session.name ? session.name : 'Student';

    const links = [
      { href: 'index.html', label: 'Home', id: 'home' },
      { href: 'dashboard.html', label: 'Dashboard', id: 'dashboard' },
      { href: 'course.html?lang=python', label: 'Courses', id: 'course' },
      { href: 'short-notes.html', label: 'Short Notes', id: 'short-notes' },
      { href: 'practice.html', label: 'Practice', id: 'practice' },
      { href: 'quiz.html', label: 'Quiz', id: 'quiz' },
      { href: 'code-lab.html', label: 'Code Lab', id: 'code-lab' },
      { href: 'calendar.html', label: 'Calendar', id: 'calendar' }
    ];

    header.className = 'navbar no-print';
    header.innerHTML = `
      <a href="index.html" class="nav-brand">
        <div class="nav-brand-logo" title="ANIKET KUMAR VERMA">AKV</div>
        <div style="display:flex;flex-direction:column;line-height:1.15;">
          <div><span class="brand-gradient">CodeLearn</span> Academy</div>
          <span style="font-size:0.65rem;font-weight:700;color:var(--text-muted);letter-spacing:0.6px;">BY ANIKET KUMAR VERMA</span>
        </div>
      </a>
      <ul class="nav-links" id="navLinksMenu">
        ${links.map(l => `<li><a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a></li>`).join('')}
      </ul>
      <div class="nav-actions">
        <div class="global-search-wrap">
          <span class="search-icon">🔍</span>
          <input type="search" id="globalSearchInput" class="global-search-input" placeholder="Search topics, notes..." autocomplete="off" />
          <div id="globalSearchDropdown" class="search-dropdown"></div>
        </div>
        <button id="themeToggleBtn" class="icon-btn" type="button" title="Toggle Theme">🌙</button>
        ${session ? `<button id="logoutBtn" class="btn btn-sm btn-secondary" type="button" title="Signed in as ${escapeHtml(studentName)}">Logout</button>` : `<a href="login.html" class="btn btn-sm btn-primary">Login</a>`}
        <button id="mobileMenuBtn" class="icon-btn mobile-menu-btn" type="button" aria-label="Menu">☰</button>
      </div>
    `;

    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => CodeLearnAuth.logout());
    }
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('navLinksMenu');
    if (mobileBtn && menu) {
      mobileBtn.addEventListener('click', () => menu.classList.toggle('open'));
    }

    if (window.CodeLearnSearch) {
      window.CodeLearnSearch.bindSearch();
    }
  }

  function renderFooter() {
    const footer = document.getElementById('appFooter');
    if (!footer) return;
    footer.className = 'site-footer no-print';
    footer.innerHTML = `
      <div style="display:inline-flex;align-items:center;gap:10px;background:#ffffff;padding:6px 14px;border-radius:12px;border:1px solid var(--border-color);margin-bottom:10px;box-shadow:var(--shadow-sm);">
        <img src="assets/logos/aniket-logo.svg" alt="ANIKET KUMAR VERMA Logo" style="height:40px;width:auto;">
      </div>
      <div><strong>CodeLearn Academy</strong> — Learn, Practice, Revise and Master Programming.</div>
      <div style="margin-top:6px;">Created by <strong>ANIKET KUMAR VERMA</strong> • Built for B.Tech Students • HTML5, CSS3, JavaScript, Python &amp; Java</div>
    `;
  }

  function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top no-print';
    btn.innerHTML = '↑';
    btn.title = 'Back to Top';
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 320);
    });
  }

  function hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('hidden'), 180);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(CodeLearnStorage.getTheme());
    const pageId = document.body.getAttribute('data-page') || '';
    if (pageId !== 'login') {
      renderNavbar(pageId);
      renderFooter();
      initBackToTop();
    }
    hideLoader();
  });

  return {
    LANGUAGES,
    getAllTopicsByLang,
    getAllTopics,
    applyTheme,
    toggleTheme,
    showToast,
    escapeHtml,
    highlightCode,
    copyText
  };
})();
