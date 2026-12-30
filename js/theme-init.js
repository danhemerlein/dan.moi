(function () {
  // Default to the system preference. An explicit choice made with the
  // toggle (theme-toggle.js) is stored in localStorage and takes priority.
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  var system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  var theme = stored === 'light' || stored === 'dark' ? stored : system;
  document.documentElement.setAttribute('data-theme', theme);
})();
