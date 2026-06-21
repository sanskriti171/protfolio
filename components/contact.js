export function initContactForm() {
  const form = document.getElementById('lab-contact-form');
  const statusDiv = document.getElementById('form-status-message');
  
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // 1. Gather values
    const nameInput = document.getElementById('requester-name');
    const emailInput = document.getElementById('requester-email');
    const topicSelect = document.getElementById('colony-topic');
    const messageInput = document.getElementById('requester-notes');
    const submitBtn = form.querySelector('button[type="submit"]');

    // 2. Simple validation
    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      showStatus('⚠️ Field Validation Error: All critical fields must be filled.', 'error');
      return;
    }

    if (!validateEmail(emailInput.value.trim())) {
      showStatus('⚠️ Email Format Invalid: Check address string syntax.', 'error');
      return;
    }

    // 3. Mock submission state
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '🧪 Processing Specimen...';

    // Simulate server write delay
    setTimeout(() => {
      // Show success feedback
      showStatus('🧬 Colony Inoculation Successful! Specimen registered. We will analyze and respond within 24 hours.', 'success');
      
      // Reset inputs
      nameInput.value = '';
      emailInput.value = '';
      topicSelect.selectedIndex = 0;
      messageInput.value = '';

      // Reset button state
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 1500);
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showStatus(msg, type) {
    statusDiv.innerHTML = msg;
    statusDiv.className = `form-status ${type}`;
    
    // Smooth scroll status message into view if offscreen
    statusDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Clear status after 8 seconds
    setTimeout(() => {
      statusDiv.style.opacity = '0';
      statusDiv.style.transition = 'opacity 0.5s ease';
      setTimeout(() => {
        statusDiv.style.display = 'none';
        statusDiv.style.opacity = '1';
      }, 500);
    }, 8000);
  }
}
