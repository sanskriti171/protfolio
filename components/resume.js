import { timelineEvents } from '../data/resumeData.js';

export function initInteractiveResume() {
  const container = document.getElementById('timeline-container');
  const filterButtons = document.querySelectorAll('.filter-btn');
  if (!container) return;

  // 1. Initial render (All events)
  renderTimeline('all');

  // 2. Add Filter Listeners
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Toggle active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      
      // Animate fade-out, render new elements, animate fade-in
      container.style.opacity = 0;
      container.style.transform = 'translateY(10px)';
      container.style.transition = 'opacity 0.25s ease, transform 0.25s ease';

      setTimeout(() => {
        renderTimeline(filter);
        container.style.opacity = 1;
        container.style.transform = 'translateY(0)';
      }, 250);
    });
  });

  // Render Timeline function
  function renderTimeline(categoryFilter) {
    container.innerHTML = '';

    const filteredEvents = timelineEvents.filter(event => {
      if (categoryFilter === 'all') return true;
      return event.category === categoryFilter;
    });

    if (filteredEvents.length === 0) {
      container.innerHTML = `<p class="no-events-msg" style="text-align: center; color: var(--text-muted); padding: 2rem;">No timeline items found for this category.</p>`;
      return;
    }

    filteredEvents.forEach((event, index) => {
      const isEven = index % 2 === 0;
      const itemClass = isEven ? 'left' : 'right';
      
      // Map category label for badge display
      let catLabel = 'Education';
      if (event.category === 'wet-lab') catLabel = 'Wet Lab';
      if (event.category === 'dry-lab') catLabel = 'Dry Lab';

      const highlightsHtml = event.highlights.map(h => `<li>${h}</li>`).join('');

      const itemHtml = `
        <div class="timeline-item ${itemClass}">
          <div class="timeline-card">
            <span class="timeline-category cat-${event.category}">${catLabel}</span>
            <h3 class="timeline-title">${event.title}</h3>
            <div class="timeline-meta">
              <span>🔬 ${event.institution}</span>
              <span>📅 ${event.date}</span>
            </div>
            <p class="timeline-desc">${event.description}</p>
            <ul class="timeline-highlights">
              ${highlightsHtml}
            </ul>
          </div>
        </div>
      `;
      container.innerHTML += itemHtml;
    });
  }
}
