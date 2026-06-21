export function initPetriDishCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId = null;
  let particles = [];
  let currentLabMode = document.documentElement.getAttribute('data-lab') || 'wet';

  // Dimensions setup
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Particle Class representing cells (Wet) or base pairs (Dry)
  class Particle {
    constructor(x, y, isWet = true) {
      this.x = x;
      this.y = y;
      this.isWet = isWet;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      
      if (this.isWet) {
        // Wet Lab: Organic cell colony
        this.radius = Math.random() * 6 + 4;
        this.color = Math.random() > 0.4 ? '#7D9B76' : '#A8C3A0'; // Moss or Sage
        this.opacity = Math.random() * 0.5 + 0.5;
        this.growthRate = 0.05;
        this.maxRadius = Math.random() * 15 + 10;
        this.isDivided = false;
      } else {
        // Dry Lab: Base pairs (A, T, C, G) or code strings
        this.char = ['A', 'T', 'C', 'G', '0', '1'][Math.floor(Math.random() * 6)];
        this.fontSize = Math.floor(Math.random() * 10 + 12);
        this.color = '#A8C3A0'; // Sage
        this.opacity = Math.random() * 0.4 + 0.6;
        this.vy = -(Math.random() * 0.6 + 0.4); // Float upwards
        this.vx = (Math.random() - 0.5) * 0.3;
      }
    }

    update(width, height, centerX, centerY, dishRadius) {
      if (this.isWet) {
        // Growth & division mechanics
        if (this.radius < this.maxRadius) {
          this.radius += this.growthRate;
        } else if (!this.isDivided && particles.length < 60) {
          // Cellular division!
          this.isDivided = true;
          this.radius = this.radius * 0.6;
          // Spawn daughter cell slightly offset
          particles.push(new Particle(this.x + this.radius, this.y + this.radius, true));
        }

        // Brownian movement
        this.vx += (Math.random() - 0.5) * 0.15;
        this.vy += (Math.random() - 0.5) * 0.15;
        
        // Speed cap
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 1.2) {
          this.vx = (this.vx / speed) * 1.2;
          this.vy = (this.vy / speed) * 1.2;
        }

        this.x += this.vx;
        this.y += this.vy;

        // Keep inside Petri Dish circle boundary
        const dx = this.x - centerX;
        const dy = this.y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance + this.radius > dishRadius - 10) {
          // Bounce inward
          const angle = Math.atan2(dy, dx);
          this.x = centerX + (dishRadius - 10 - this.radius) * Math.cos(angle);
          this.y = centerY + (dishRadius - 10 - this.radius) * Math.sin(angle);
          this.vx = -this.vx * 0.8;
          this.vy = -this.vy * 0.8;
        }
      } else {
        // Dry lab behavior (matrix rain / upward coding streams)
        this.x += this.vx;
        this.y += this.vy;
        this.opacity -= 0.003; // Slowly fade out
        
        if (this.y < centerY - dishRadius + 10 || this.opacity <= 0) {
          // Reset at the bottom of the dish
          this.y = centerY + dishRadius - 20;
          this.x = centerX + (Math.random() - 0.5) * (dishRadius * 1.4);
          this.opacity = Math.random() * 0.4 + 0.6;
          this.char = ['A', 'T', 'C', 'G', '0', '1'][Math.floor(Math.random() * 6)];
        }
      }
    }

    draw(ctx) {
      ctx.save();
      if (this.isWet) {
        // Glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Code stream drawing
        ctx.font = `bold ${this.fontSize}px 'Fira Code', monospace`;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fillText(this.char, this.x, this.y);
      }
      ctx.restore();
    }
  }

  // Populate initial particles
  function populate(mode) {
    particles = [];
    const rect = canvas.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dishRadius = 150; // Align with petri-dish-rim in style.css

    const isWet = mode === 'wet';
    const count = isWet ? 15 : 40;

    for (let i = 0; i < count; i++) {
      let x, y;
      if (isWet) {
        // Generate inside petri dish bounds
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * (dishRadius - 40);
        x = centerX + r * Math.cos(angle);
        y = centerY + r * Math.sin(angle);
      } else {
        // Vertical column distribute
        x = centerX + (Math.random() - 0.5) * (dishRadius * 1.5);
        y = centerY + (Math.random() - 0.5) * (dishRadius * 1.8);
      }
      particles.push(new Particle(x, y, isWet));
    }
  }

  populate(currentLabMode);

  // Inoculation on Canvas click (Grow a colony or spawn a digital trace)
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dishRadius = 150;

    // Check if clicked inside Petri dish boundaries
    const dx = clickX - centerX;
    const dy = clickY - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < dishRadius) {
      const isWet = currentLabMode === 'wet';
      // Inoculate/Spawn 4-5 particles at once
      for (let i = 0; i < 4; i++) {
        const offsetAngle = Math.random() * Math.PI * 2;
        const offsetR = Math.random() * 8;
        const pX = clickX + offsetR * Math.cos(offsetAngle);
        const pY = clickY + offsetR * Math.sin(offsetAngle);
        particles.push(new Particle(pX, pY, isWet));
      }
      
      // Visual feedback at clicked spot
      drawPulse(clickX, clickY);
    }
  });

  function drawPulse(x, y) {
    let radius = 1;
    const maxRadius = 30;
    const color = currentLabMode === 'wet' ? '#7D9B76' : '#A8C3A0';

    function pulseAnimation() {
      if (radius < maxRadius) {
        radius += 2;
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.globalAlpha = 1 - (radius / maxRadius);
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }
    }
    // We will draw it as part of the rendering loop
    pulses.push({ x, y, radius, maxRadius, color });
  }

  let pulses = [];

  // Main Loop
  function animate() {
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const dishRadius = 150;

    ctx.clearRect(0, 0, width, height);

    // Update & draw pulses
    pulses.forEach((p, idx) => {
      p.radius += 1.5;
      if (p.radius >= p.maxRadius) {
        pulses.splice(idx, 1);
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 1 - (p.radius / p.maxRadius);
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
    });

    // Update & draw particles
    particles.forEach(p => {
      p.update(width, height, centerX, centerY, dishRadius);
      p.draw(ctx);
    });

    // Drawing links between close bacteria (only in Wet lab mode for visual connection)
    if (currentLabMode === 'wet') {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 45) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            // Dynamic link color based on theme
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            ctx.strokeStyle = isDark ? 'rgba(168, 195, 160, 0.15)' : 'rgba(85, 107, 79, 0.1)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  animate();

  // Listen to Environment Mode Change
  window.addEventListener('labChanged', (e) => {
    currentLabMode = e.detail.lab;
    populate(currentLabMode);
  });
}
