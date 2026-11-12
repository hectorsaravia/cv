(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored ?? 'dark';
    var isDark = theme === 'dark';
    var el = document.documentElement;
    el.classList.toggle('dark', isDark);
    el.setAttribute('data-theme', theme);
  } catch (e) {}
})();
