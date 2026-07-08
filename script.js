(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    /* =========================================================
       1. CUSTOM CURSOR
       ========================================================= */
    if (window.matchMedia('(pointer: fine)').matches) {
      const cursor = document.getElementById('cursor');
      const cursorRing = document.getElementById('cursor-ring');

      if (cursor && cursorRing) {
        document.addEventListener('mousemove', function (e) {
          cursor.style.left = e.clientX - 3 + 'px';
          cursor.style.top = e.clientY - 3 + 'px';
          cursorRing.style.left = e.clientX - 18 + 'px';
          cursorRing.style.top = e.clientY - 18 + 'px';
        });

        const interactiveSelector =
          'a, button, .project-card, .about-card, .skill-tag, .contact-item';

        document.querySelectorAll(interactiveSelector).forEach(function (el) {
          el.addEventListener('mouseenter', function () {
            cursorRing.classList.add('cursor-hover');
            cursor.style.transform = 'scale(2)';
          });
          el.addEventListener('mouseleave', function () {
            cursorRing.classList.remove('cursor-hover');
            cursor.style.transform = 'scale(1)';
          });
        });
      }
    }

    /* =========================================================
       2. LOADER
       ========================================================= */
    (function initLoader() {
      const loader = document.getElementById('loader');
      const loaderBar = document.querySelector('.loader-bar');
      const loaderNum = document.getElementById('loader-num');

      if (!loader || !loaderBar || !loaderNum) return;

      const duration = 2500; // ~2.5 seconds
      let start = null;

      function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
      }

      function animateLoader(timestamp) {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const rawProgress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuart(rawProgress);
        const value = Math.round(eased * 100);

        loaderBar.style.width = value + '%';
        loaderNum.textContent = value;

        if (rawProgress < 1) {
          requestAnimationFrame(animateLoader);
        } else {
          // Loading complete — hide the loader
          loader.classList.add('loader-hidden');
          setTimeout(function () {
            loader.style.display = 'none';
          }, 600);
        }
      }

      requestAnimationFrame(animateLoader);
    })();

    /* =========================================================
       3. PARTICLE CANVAS BACKGROUND
       ========================================================= */
    (function initParticles() {
      const canvas = document.getElementById('bg-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      const PARTICLE_COUNT = 80;
      const CONNECTION_DIST = 120;
      let particles = [];
      let w, h;

      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
      resize();
      window.addEventListener('resize', resize);

      // Seed particles
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: 1 + Math.random(),
          opacity: 0.2 + Math.random() * 0.4
        });
      }

      function drawParticles() {
        ctx.clearRect(0, 0, w, h);

        // Move & draw each particle
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          // Wrap around edges
          if (p.x < 0) p.x = w;
          else if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          else if (p.y > h) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(124,92,252,' + p.opacity + ')';
          ctx.fill();
        }

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < CONNECTION_DIST) {
              const lineOpacity = (1 - dist / CONNECTION_DIST) * 0.25;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = 'rgba(124,92,252,' + lineOpacity + ')';
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }

        requestAnimationFrame(drawParticles);
      }

      requestAnimationFrame(drawParticles);
    })();

    /* =========================================================
       4. TYPING EFFECT
       ========================================================= */
    (function initTyping() {
      const el = document.getElementById('typing-el');
      if (!el) return;

      const phrases = [
        'Building with Python 🐍',
        'Solving with DSA 🧠',
        'Exploring C programming ⚙️',
        'Open to opportunities 🚀'
      ];

      let phraseIdx = 0;
      let charIdx = 0;
      let isDeleting = false;

      function type() {
        const current = phrases[phraseIdx];

        if (!isDeleting) {
          // Typing forward
          charIdx++;
          el.textContent = current.substring(0, charIdx);

          if (charIdx === current.length) {
            // Finished typing — pause then delete
            isDeleting = true;
            setTimeout(type, 2000);
            return;
          }
          setTimeout(type, 60);
        } else {
          // Deleting
          charIdx--;
          el.textContent = current.substring(0, charIdx);

          if (charIdx === 0) {
            // Finished deleting — move to next phrase
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            setTimeout(type, 500);
            return;
          }
          setTimeout(type, 35);
        }
      }

      type();
    })();

    /* =========================================================
       5. NAVIGATION SCROLL STATE
       ========================================================= */
    (function initNav() {
      const nav = document.getElementById('nav');
      if (!nav) return;

      let ticking = false;

      window.addEventListener('scroll', function () {
        if (!ticking) {
          requestAnimationFrame(function () {
            if (window.scrollY > 50) {
              nav.classList.add('nav-scrolled');
            } else {
              nav.classList.remove('nav-scrolled');
            }
            ticking = false;
          });
          ticking = true;
        }
      });
    })();

    /* =========================================================
       6. MOBILE MENU
       ========================================================= */
    (function initMobileMenu() {
      const hamburger = document.getElementById('hamburger');
      const mobileMenu = document.getElementById('mobile-menu');
      if (!hamburger || !mobileMenu) return;

      function closeMenu() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }

      hamburger.addEventListener('click', function () {
        const isOpen = hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      mobileMenu.querySelectorAll('.mobile-link').forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });
    })();

    /* =========================================================
       7. SCROLL REVEAL (IntersectionObserver)
       ========================================================= */
    (function initReveal() {
      const reveals = document.querySelectorAll('.reveal');
      if (!reveals.length) return;

      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
      );

      reveals.forEach(function (el) {
        observer.observe(el);
      });
    })();

    /* =========================================================
       8. SKILL BAR ANIMATION
       ========================================================= */
    (function initSkillBars() {
      const fills = document.querySelectorAll('.skill-fill');
      if (!fills.length) return;

      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const target = entry.target;
              target.style.width = target.getAttribute('data-w') + '%';
              obs.unobserve(target);
            }
          });
        },
        { threshold: 0.3 }
      );

      fills.forEach(function (el) {
        observer.observe(el);
      });
    })();

    /* =========================================================
       9. TERMINAL TYPEWRITER
       ========================================================= */
    (function initTerminal() {
      const terminalBody = document.getElementById('terminal-body');
      if (!terminalBody) return;

      const sequence = [
        { type: 'command', text: 'sri --about' },
        { type: 'output', text: 'CS Engineering student @ St. Xavier\'s Catholic College of Engineering' },
        { type: 'output', text: 'CGPA: 8.01 | Focus: DSA, Python, C' },
        { type: 'command', text: 'sri --skills --top' },
        { type: 'output', text: '→ Python ████████░░ 80%' },
        { type: 'output', text: '→ Problem Solving █████████░ 85%' },
        { type: 'output', text: '→ Data Structures ████████░░ 75%' },
        { type: 'command', text: 'sri --status' },
        { type: 'output', text: '🟢 Open to internships & collaborations!' }
      ];

      let hasRun = false;

      function typeText(container, text, speed) {
        return new Promise(function (resolve) {
          let i = 0;
          const span = document.createElement('span');
          container.appendChild(span);

          function tick() {
            if (i < text.length) {
              span.textContent += text.charAt(i);
              i++;
              setTimeout(tick, speed);
            } else {
              resolve();
            }
          }
          tick();
        });
      }

      function delay(ms) {
        return new Promise(function (resolve) {
          setTimeout(resolve, ms);
        });
      }

      async function runSequence() {
        for (let i = 0; i < sequence.length; i++) {
          const item = sequence[i];
          const line = document.createElement('div');
          line.className = 'term-line';

          if (item.type === 'command') {
            const prompt = document.createElement('span');
            prompt.className = 'term-prompt';
            prompt.textContent = 'sri@dev:~$ ';
            line.appendChild(prompt);
          }

          terminalBody.appendChild(line);
          // Auto-scroll terminal to bottom
          terminalBody.scrollTop = terminalBody.scrollHeight;

          const speed = item.type === 'command' ? 40 : 20;
          await typeText(line, item.text, speed);
          await delay(300);
        }

        // Add blinking cursor at the end
        const cursorLine = document.createElement('div');
        cursorLine.className = 'term-line';
        const promptSpan = document.createElement('span');
        promptSpan.className = 'term-prompt';
        promptSpan.textContent = 'sri@dev:~$ ';
        cursorLine.appendChild(promptSpan);
        const cursorSpan = document.createElement('span');
        cursorSpan.className = 'term-cursor';
        cursorLine.appendChild(cursorSpan);
        terminalBody.appendChild(cursorLine);
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }

      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !hasRun) {
              hasRun = true;
              runSequence();
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      observer.observe(terminalBody);
    })();

    /* =========================================================
       10. 3D TILT CARD
       ========================================================= */
    (function initTiltCard() {
      const card = document.getElementById('tilt-card');
      if (!card) return;

      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const halfW = rect.width / 2;
        const halfH = rect.height / 2;

        const rotateY = ((e.clientX - centerX) / halfW) * 12;
        const rotateX = -((e.clientY - centerY) / halfH) * 12;

        card.style.transform =
          'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.03,1.03,1.03)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform =
          'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      });
    })();

    /* =========================================================
       11. CONTACT FORM (Dummy)
       ========================================================= */
    (function initContactForm() {
      const sendBtn = document.getElementById('send-btn');
      if (!sendBtn) return;

      sendBtn.addEventListener('click', function (e) {
        e.preventDefault();

        // Gather all input/textarea fields in the parent form (or section)
        const form = sendBtn.closest('form') || sendBtn.parentElement;
        const fields = form.querySelectorAll('input, textarea');
        let allFilled = true;

        fields.forEach(function (field) {
          if (!field.value.trim()) {
            allFilled = false;
          }
        });

        if (!allFilled) return;

        // Visual success feedback
        const originalText = sendBtn.textContent;
        sendBtn.textContent = '✓ Sent!';
        sendBtn.classList.add('success');
        sendBtn.disabled = true;

        setTimeout(function () {
          sendBtn.textContent = originalText;
          sendBtn.classList.remove('success');
          sendBtn.disabled = false;

          // Clear fields
          fields.forEach(function (field) {
            field.value = '';
          });
        }, 2000);
      });
    })();

    /* =========================================================
       12. MUSIC PLAYER TOGGLE
       ========================================================= */
    (function initMusicPlayer() {
      const music = document.getElementById('bg-music');
      const toggleBtn = document.getElementById('music-toggle');
      if (!music || !toggleBtn) return;

      // Ensure volume is reasonable
      music.volume = 0.5;
      let isPlaying = false;

      toggleBtn.addEventListener('click', function () {
        if (isPlaying) {
          music.pause();
          toggleBtn.classList.remove('playing');
          toggleBtn.textContent = '🎵';
        } else {
          music.play().then(() => {
            toggleBtn.classList.add('playing');
            toggleBtn.textContent = '⏸';
          }).catch(err => {
            console.log('Audio playback failed:', err);
          });
        }
        isPlaying = !isPlaying;
      });
    })();

  }); // end DOMContentLoaded
})();
