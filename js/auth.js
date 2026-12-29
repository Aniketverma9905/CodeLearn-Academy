/* CodeLearn Academy - Local Demo Authentication */
window.CodeLearnAuth = (function () {
  function initLoginPage() {
    const form = document.getElementById('authForm');
    if (!form) return;

    const session = CodeLearnStorage.getSession();
    if (session && session.name) {
      window.location.href = 'dashboard.html';
      return;
    }

    const nameInput = document.getElementById('studentName');
    const passInput = document.getElementById('studentPassword');
    const toggleBtn = document.getElementById('togglePasswordBtn');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const feedback = document.getElementById('authFeedback');

    function showMessage(msg, isError) {
      feedback.textContent = msg;
      feedback.style.display = 'block';
      feedback.className = isError ? 'badge badge-danger' : 'badge badge-success';
    }

    if (toggleBtn && passInput) {
      toggleBtn.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        toggleBtn.textContent = isPass ? 'Hide' : 'Show';
      });
    }

    if (loginBtn) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (nameInput.value || '').trim();
        const pass = (passInput.value || '').trim();
        if (!name || !pass) {
          showMessage('Please enter both Student Name and Password.', true);
          return;
        }
        const users = CodeLearnStorage.getUsers();
        const matched = users.find(u => u.name.toLowerCase() === name.toLowerCase() && u.password === pass);
        if (!matched) {
          // Allow quick demo login if no users exist yet or credentials don't match?
          // No, validate properly and tell user to click Create Account if new!
          showMessage('Invalid credentials. Click "Create Account" if you are a new student.', true);
          return;
        }
        CodeLearnStorage.setSession({ name: matched.name, joinedAt: matched.joinedAt });
        showMessage('Login successful! Redirecting to dashboard...', false);
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 450);
      });
    }

    if (registerBtn) {
      registerBtn.addEventListener('click', () => {
        const name = (nameInput.value || '').trim();
        const pass = (passInput.value || '').trim();
        if (name.length < 2 || pass.length < 4) {
          showMessage('Student Name (min 2 chars) and Password (min 4 chars) required.', true);
          return;
        }
        const users = CodeLearnStorage.getUsers();
        if (users.some(u => u.name.toLowerCase() === name.toLowerCase())) {
          showMessage('Account already exists! Please click Login.', true);
          return;
        }
        const newUser = { name, password: pass, joinedAt: new Date().toISOString() };
        users.push(newUser);
        CodeLearnStorage.saveUsers(users);
        CodeLearnStorage.setSession({ name: newUser.name, joinedAt: newUser.joinedAt });
        showMessage('Account created! Redirecting to dashboard...', false);
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 450);
      });
    }
  }

  function logout() {
    CodeLearnStorage.clearSession();
    window.location.href = 'login.html';
  }

  document.addEventListener('DOMContentLoaded', initLoginPage);

  return { logout };
})();
