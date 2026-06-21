import { initThemeToggle } from './components/themeToggle.js';
import { initPetriDishCanvas } from './components/petriDish.js';
import { initInteractiveResume } from './components/resume.js';
import { initContactForm } from './components/contact.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Theme and Lab State (this updates the document attributes first)
  initThemeToggle();

  // 2. Initialize Interactive Canvas (Petri Dish / Sequence Visualizer)
  initPetriDishCanvas();

  // 3. Initialize Timeline Filter & List Rendering
  initInteractiveResume();

  // 4. Initialize Contact Requisition Form Validation
  initContactForm();

  // 5. Add a minor scroll-spy effect or print welcome message
  console.log("%c🧬 Welcome to the Bio-Coder lab! %cWet Lab meets Dry Lab.", "color: #7D9B76; font-weight: bold; font-size: 1.2rem;", "color: #A8C3A0; font-style: italic;");
});
