export function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const labSliderBtn = document.getElementById('lab-toggle-slider-btn');
  const labToggleWet = document.getElementById('lab-toggle-wet');
  const labToggleDry = document.getElementById('lab-toggle-dry');
  const root = document.documentElement;

  // 1. Light/Dark Mode Toggle
  let currentTheme = localStorage.getItem('theme') || 'dark';
  root.setAttribute('data-theme', currentTheme);
  updateThemeUI(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeUI(currentTheme);
  });

  function updateThemeUI(theme) {
    if (theme === 'dark') {
      themeToggleBtn.innerHTML = '☀️'; // Show sun when dark to switch to light
      themeToggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
    } else {
      themeToggleBtn.innerHTML = '🌙'; // Show moon when light to switch to dark
      themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
    }
  }

  // 2. Wet/Dry Lab Toggle
  let currentLab = localStorage.getItem('lab-mode') || 'wet';
  root.setAttribute('data-lab', currentLab);
  updateLabUI(currentLab);

  labToggleWet.addEventListener('click', () => setLabMode('wet'));
  labToggleDry.addEventListener('click', () => setLabMode('dry'));

  function setLabMode(mode) {
    if (currentLab === mode) return;
    currentLab = mode;
    root.setAttribute('data-lab', currentLab);
    localStorage.setItem('lab-mode', currentLab);
    updateLabUI(currentLab);
    
    // Dispatch a custom event to notify other components (e.g. canvas visualizer)
    const event = new CustomEvent('labChanged', { detail: { lab: currentLab } });
    window.dispatchEvent(event);
  }

  function updateLabUI(lab) {
    if (lab === 'wet') {
      labToggleWet.classList.add('active');
      labToggleDry.classList.remove('active');
      document.querySelectorAll('.wet-highlight').forEach(el => el.style.display = 'inline');
      document.querySelectorAll('.dry-highlight').forEach(el => el.style.display = 'none');
    } else {
      labToggleWet.classList.remove('active');
      labToggleDry.classList.add('active');
      document.querySelectorAll('.wet-highlight').forEach(el => el.style.display = 'none');
      document.querySelectorAll('.dry-highlight').forEach(el => el.style.display = 'inline');
    }
  }
}
