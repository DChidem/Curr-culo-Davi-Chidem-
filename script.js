document.addEventListener('DOMContentLoaded', function () {
  const skills = document.querySelectorAll('.skill-fill');
  skills.forEach((skill) => {
    const level = skill.dataset.level || '0';
    skill.style.width = level + '%';
  });

  // Theme toggle
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const body = document.body;

  // Check for saved theme preference or default to dark
  const currentTheme = localStorage.getItem('theme') || 'dark';
  body.classList.toggle('light', currentTheme === 'light');
  themeToggleBtn.innerHTML = currentTheme === 'light' ? '<div>🌙</div><div>Escurecer</div>' : '<div>☀️</div><div>Clarear</div>';

  themeToggleBtn.addEventListener('click', () => {
    const isLight = body.classList.toggle('light');
    const newTheme = isLight ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    themeToggleBtn.innerHTML = isLight ? '<div>🌙</div><div>Escurecer</div>' : '<div>☀️</div><div>Clarear</div>';
  });

  const root = document.documentElement;
  document.addEventListener('mousemove', (event) => {
    root.style.setProperty('--cursor-x', event.clientX + 'px');
    root.style.setProperty('--cursor-y', event.clientY + 'px');
  });
});
