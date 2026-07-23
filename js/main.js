/* -------------------------------------------------------------
 * ARKA DIGITAL / NAVBAR DIGITAL - Master JavaScript Engine
 * Kinetic Typography Canvas Particle Simulation ("Let's build"),
 * Digital Matrix Rain, Binary Code Wave, Glowing Grid,
 * Analog Mechanical Signal Break Trigger, VHS Tracking, Header Blur,
 * Subnav Tracker, FAQ Accordion, Work Filter, Calendar Modal
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initHeaderScroll();
  initMobileMenu();
  initMatrixRainCanvas();
  initKineticTypographyCanvas();
  initBinaryWaveCanvas();
  initSignalBreakEffect();
  initStickySubnav();
  initFaqAccordion();
  initWorkFilter();
  initContactForm();
  initCalendarModal();
  initHeadingLetterAnimation();
  initInteractiveFlagBackground();
});

/* -------------------------------------------------------------
 * 13. Staggered Heading Line & Character Reveal Entrance
 * ------------------------------------------------------------- */
function initHeadingLetterAnimation() {
  // Target hero and CTA titles specifically across pages
  const headings = document.querySelectorAll('.heading-letter-animation, .home-hero-title, .page-title, .lime-title');
  if (!headings.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  headings.forEach((heading) => {
    heading.classList.add('heading-letter-animation');

    if (!reduceMotion) {
      splitHeadingText(heading);
    }
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    headings.forEach(heading => heading.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, headingObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        headingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  headings.forEach(heading => observer.observe(heading));
}

function splitHeadingText(heading) {
  if (heading.dataset.split === 'true') return;
  heading.dataset.split = 'true';

  // 1. Wrap lines separated by <br> in <span class="heading-line">
  if (!heading.querySelector('.heading-line')) {
    const rawHTML = heading.innerHTML;
    const lineStrings = rawHTML.split(/<br\s*\/?>/i);
    const wrappedHTML = lineStrings
      .map(lineStr => `<span class="heading-line">${lineStr.trim()}</span>`)
      .join('');
    heading.innerHTML = wrappedHTML;
  }

  // 2. Wrap words in .heading-word and characters in .heading-letter
  let letterIndex = 0;
  const lines = heading.querySelectorAll('.heading-line');

  lines.forEach(line => {
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue) textNodes.push(node);
    }

    textNodes.forEach(textNode => {
      const fragment = document.createDocumentFragment();
      const str = textNode.nodeValue;
      const tokens = str.split(/(\s+)/);

      tokens.forEach(token => {
        if (!token) return;
        if (/^\s+$/.test(token)) {
          fragment.appendChild(document.createTextNode(token));
        } else {
          const wordSpan = document.createElement('span');
          wordSpan.className = 'heading-word';

          for (let i = 0; i < token.length; i++) {
            const char = token[i];
            const letterSpan = document.createElement('span');
            letterSpan.className = 'heading-letter';
            letterSpan.textContent = char;
            letterSpan.style.setProperty('--letter-index', letterIndex);
            wordSpan.appendChild(letterSpan);
            letterIndex++;
          }

          fragment.appendChild(wordSpan);
        }
      });

      textNode.parentNode.replaceChild(fragment, textNode);
    });
  });
}

/* -------------------------------------------------------------
 * 1. Custom Ring + Dot Inertia Follower Cursor
 * ------------------------------------------------------------- */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.custom-cursor-dot');
  
  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;
  
  const cursorSpeed = 0.18;
  const dotSpeed = 0.45;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateCursor() {
    cursorX += (mouseX - cursorX) * cursorSpeed;
    cursorY += (mouseY - cursorY) * cursorSpeed;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    dotX += (mouseX - dotX) * dotSpeed;
    dotY += (mouseY - dotY) * dotSpeed;
    dot.style.left = `${dotX}px`;
    dot.style.top = `${dotY}px`;

    requestAnimationFrame(updateCursor);
  }
  
  requestAnimationFrame(updateCursor);

  const hoverElements = document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .service-accordion-row, .proof-card, .faq-question, .contact-info-card');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
}

/* -------------------------------------------------------------
 * 2. Header Scroll Backdrop Blur State
 * ------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* -------------------------------------------------------------
 * 3. Mobile Navigation Drawer Toggle
 * ------------------------------------------------------------- */
function initMobileMenu() {
  const trigger = document.querySelector('.menu-trigger');
  const overlay = document.querySelector('.menu-overlay');
  if (!trigger || !overlay) return;

  trigger.addEventListener('click', () => {
    const isOpen = overlay.classList.toggle('open');
    trigger.setAttribute('aria-expanded', isOpen);
    
    const lines = trigger.querySelectorAll('.burger-line');
    if (isOpen) {
      lines[0].style.transform = 'translateY(6px) rotate(45deg)';
      lines[1].style.opacity = '0';
      lines[2].style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
      lines[0].style.transform = 'none';
      lines[1].style.opacity = '1';
      lines[2].style.transform = 'none';
    }
  });

  const overlayLinks = overlay.querySelectorAll('a');
  overlayLinks.forEach(link => {
    link.addEventListener('click', () => {
      overlay.classList.remove('open');
      const lines = trigger.querySelectorAll('.burger-line');
      lines[0].style.transform = 'none';
      lines[1].style.opacity = '1';
      lines[2].style.transform = 'none';
    });
  });
}

/* -------------------------------------------------------------
 * 4. DIGITAL MATRIX RAIN BACKGROUND CANVAS
 * Soft lime green data streams falling behind all content
 * ------------------------------------------------------------- */
function initMatrixRainCanvas() {
  const canvas = document.getElementById('matrix-rain-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = '01アイウエオカキクケコサシスセソ<>{}[]|/\\=+-_@#$%&*';
  const charArray = chars.split('');
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = new Array(columns).fill(1);

  // Randomize starting positions so it doesn't look uniform
  for (let i = 0; i < drops.length; i++) {
    drops[i] = Math.random() * -100;
  }

  function drawMatrix() {
    // Translucent black fill to create trail fade effect
    ctx.fillStyle = 'rgba(10, 11, 10, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

    for (let i = 0; i < drops.length; i++) {
      // Pick random character
      const char = charArray[Math.floor(Math.random() * charArray.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // Lead character is brighter lime, trail is dimmer
      if (Math.random() > 0.92) {
        // Bright lead glow character
        ctx.fillStyle = 'rgba(228, 255, 107, 0.9)';
        ctx.shadowColor = '#d8fa55';
        ctx.shadowBlur = 8;
      } else {
        // Standard stream character
        ctx.fillStyle = `rgba(216, 250, 85, ${0.15 + Math.random() * 0.25})`;
        ctx.shadowBlur = 0;
      }

      ctx.fillText(char, x, y);
      ctx.shadowBlur = 0;

      // Reset drop to top with random delay when it goes past bottom
      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }

    requestAnimationFrame(drawMatrix);
  }

  // Recalculate columns on resize
  window.addEventListener('resize', () => {
    columns = Math.floor(canvas.width / fontSize);
    const newDrops = new Array(columns).fill(1);
    for (let i = 0; i < newDrops.length; i++) {
      newDrops[i] = drops[i] !== undefined ? drops[i] : Math.random() * -100;
    }
    drops = newDrops;
  });

  drawMatrix();
}

/* -------------------------------------------------------------
 * 5. "Let's build" ScrollTrigger Separation
 * ------------------------------------------------------------- */
function initKineticTypographyCanvas() {
  const heroSection = document.querySelector('#build-hero');
  if (!heroSection) return;

  const stickyPanel = heroSection.querySelector('.kinetic-sticky-panel');
  const mainHeading = heroSection.querySelector('.kinetic-heading');
  const leftWord = heroSection.querySelector('.kinetic-heading .kinetic-word-left');
  const rightWord = heroSection.querySelector('.kinetic-heading .kinetic-word-right');
  const impactCircle = heroSection.querySelector('.impact-circle');
  const subcaption = heroSection.querySelector('.kinetic-subcaption');
  const shatterOverlay = heroSection.querySelector('.shatter-overlay');
  const shatterSlices = heroSection.querySelectorAll('.shatter-slice');

  const gsapInstance = window.gsap;
  const scrollTrigger = window.ScrollTrigger;

  if (!leftWord || !rightWord || !gsapInstance || !scrollTrigger) return;

  gsapInstance.registerPlugin(scrollTrigger);

  // Clean up any prior animation instance if called again
  if (heroSection._gsapTimeline) {
    heroSection._gsapTimeline.kill();
    if (heroSection._gsapTrigger) heroSection._gsapTrigger.kill();
  }

  // Reduced motion fallback
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    gsapInstance.set([leftWord, rightWord], { x: 0 });
    if (subcaption) gsapInstance.set(subcaption, { opacity: 1, y: 0 });
    return;
  }

  const createAnimation = () => {
    // Single Master Timeline controlled by ScrollTrigger
    const tl = gsapInstance.timeline({
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: '+=220%',
        scrub: 1,
        pin: stickyPanel,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    heroSection._gsapTimeline = tl;
    heroSection._gsapTrigger = tl.scrollTrigger;

    const getOffscreenLeft = () => -window.innerWidth * 0.6;
    const getOffscreenRight = () => window.innerWidth * 0.6;

    // Set Initial State (Progress 0)
    gsapInstance.set(leftWord, { x: getOffscreenLeft() });
    gsapInstance.set(rightWord, { x: getOffscreenRight() });
    if (impactCircle) gsapInstance.set(impactCircle, { scale: 0.3, opacity: 0 });
    if (subcaption) gsapInstance.set(subcaption, { opacity: 0, y: 8 });
    if (shatterOverlay) gsapInstance.set(shatterOverlay, { opacity: 0 });
    if (mainHeading) gsapInstance.set(mainHeading, { opacity: 1 });

    if (shatterSlices.length) {
      gsapInstance.set(shatterSlices, { x: 0, y: 0, rotation: 0, opacity: 1 });
    }

    // -------------------------------------------------------------
    // PHASE 1: Words Enter from Opposite Sides (0s to 3.8s)
    // -------------------------------------------------------------
    tl.to(leftWord, {
      x: 0,
      ease: 'power2.out',
      duration: 3.8
    }, 0)
    .to(rightWord, {
      x: 0,
      ease: 'power2.out',
      duration: 3.8
    }, 0);

    // -------------------------------------------------------------
    // PHASE 2: Collision Impact & Immediate Shatter Break (3.8s - 8.0s)
    // -------------------------------------------------------------
    // Flash background on impact
    if (stickyPanel) {
      tl.to(stickyPanel, {
        backgroundColor: 'rgba(32, 45, 12, 1)',
        duration: 0.3,
        ease: 'power1.out'
      }, 3.8)
      .to(stickyPanel, {
        backgroundColor: '#000000',
        duration: 0.7,
        ease: 'power1.in'
      }, 4.1);
    }

    // Shockwave ring pulse at collision
    if (impactCircle) {
      tl.fromTo(impactCircle,
        { scale: 0.2, opacity: 0.9 },
        { scale: 2.0, opacity: 0, duration: 1.2, ease: 'power2.out' },
        3.8
      );
    }

    // Instant switch to shattered sliced overlay right at impact
    if (mainHeading) {
      tl.to(mainHeading, {
        opacity: 0,
        duration: 0.02
      }, 3.8);
    }

    if (shatterOverlay) {
      tl.to(shatterOverlay, {
        opacity: 1,
        duration: 0.02
      }, 3.8);

      const sliceParams = [
        { x: -160, y: -160, rot: -16 },
        { x: 170,  y: -120, rot: 14 },
        { x: -210, y: -40,  rot: -18 },
        { x: 220,  y: 30,   rot: 16 },
        { x: -190, y: 100,  rot: -12 },
        { x: 200,  y: 160,  rot: 18 },
        { x: -170, y: 220,  rot: -14 },
        { x: 160,  y: 270,  rot: 13 },
        { x: -100, y: 320,  rot: -9 }
      ];

      shatterSlices.forEach((slice, idx) => {
        const param = sliceParams[idx] || { x: (idx % 2 === 0 ? -120 : 120), y: 150 + idx * 40, rot: 5 };

        tl.to(slice, {
          x: param.x,
          y: param.y,
          rotation: param.rot,
          opacity: 0,
          duration: 3.5,
          ease: 'power2.out'
        }, 3.82 + idx * 0.02);
      });
    }

    // Subtitle emerges cleanly following the shatter collision
    if (subcaption) {
      tl.to(subcaption, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        ease: 'power2.out'
      }, 4.2);
    }

    scrollTrigger.refresh();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(createAnimation);
  } else {
    window.addEventListener('load', createAnimation, { once: true });
  }
}

function initLegacyKineticTypographyCanvas() {
  const canvas = document.getElementById('kinetic-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let animationStart = 0;
  let glowProgress = 0;
  let animationFrame;
  const duration = 1000;

  function resizeCanvas() {
    width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight || 500;
    drawFrame(0);
  }

  window.addEventListener('resize', resizeCanvas);

  function drawFrame(progress) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    const fontSize = Math.min(width * 0.14, 130);
    ctx.font = `800 ${fontSize}px "Outfit", sans-serif`;
    ctx.textBaseline = 'middle';

    const leftWord = "Let's";
    const rightWord = 'build';
    const gap = ctx.measureText(' ').width;
    const leftWidth = ctx.measureText(leftWord).width;
    const rightWidth = ctx.measureText(rightWord).width;
    const totalWidth = leftWidth + gap + rightWidth;
    const targetLeft = (width - totalWidth) / 2;
    const startOffset = Math.max(width * 0.28, 150);
    const settle = easeOutBack(progress);
    const y = height / 2 - 10;

    if (progress >= 1) {
      glowProgress = Math.min(1, glowProgress + 0.045);
    }

    if (glowProgress > 0) {
      const radius = Math.min(width, height) * (0.08 + glowProgress * 0.28);
      const glow = ctx.createRadialGradient(width / 2, y, 0, width / 2, y, radius);
      glow.addColorStop(0, `rgba(216, 250, 85, ${0.16 * (1 - glowProgress)})`);
      glow.addColorStop(1, 'rgba(216, 250, 85, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(width / 2, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText(leftWord, targetLeft - startOffset * (1 - settle), y);
    ctx.fillStyle = '#d8fa55';
    ctx.fillText(rightWord, targetLeft + leftWidth + gap + startOffset * (1 - settle), y);
  }

  function easeOutBack(progress) {
    const overshoot = 1.3;
    const shifted = progress - 1;
    return 1 + (overshoot + 1) * shifted * shifted * shifted + overshoot * shifted * shifted;
  }

  function playEntrance() {
    cancelAnimationFrame(animationFrame);
    animationStart = performance.now();
    isAnimating = true;
    glowProgress = 0;

    function step(now) {
      const progress = Math.min((now - animationStart) / duration, 1);
      drawFrame(progress);

      if (progress < 1 || glowProgress < 1) {
          animationFrame = requestAnimationFrame(step);
        } else {
          drawFrame(1);
        }
    }

    animationFrame = requestAnimationFrame(step);
  }

  canvas.addEventListener('click', playEntrance);
  resizeCanvas();
  playEntrance();
}

/* -------------------------------------------------------------
 * 6. BINARY CODE WAVE CANVAS
 * Flowing wave of binary code (0s and 1s) that ripples across
 * the kinetic typography section, echoing the "Let's build" text.
 * Transitions from the glitch particles into a sleek sine wave.
 * ------------------------------------------------------------- */
function initBinaryWaveCanvas() {
  const canvas = document.getElementById('binary-wave-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let time = 0;
  let binaryChars = [];
  const charSize = 13;

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight || 500;
    generateBinaryField();
  }

  function generateBinaryField() {
    binaryChars = [];
    const cols = Math.ceil(width / charSize);
    const rows = Math.ceil(height / charSize);

    for (let col = 0; col < cols; col++) {
      for (let row = 0; row < rows; row++) {
        binaryChars.push({
          x: col * charSize,
          y: row * charSize,
          char: Math.random() > 0.5 ? '1' : '0',
          baseAlpha: 0,
          col: col,
          row: row,
          flipTimer: Math.random() * 200
        });
      }
    }
  }

  window.addEventListener('resize', resize);
  resize();

  function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.font = `500 ${charSize - 2}px 'JetBrains Mono', monospace`;

    time += 0.012;

    for (let i = 0; i < binaryChars.length; i++) {
      const bc = binaryChars[i];

      // Create a flowing sine wave that sweeps horizontally
      const waveX = bc.col * 0.08;
      const waveY = bc.row * 0.06;
      const wave1 = Math.sin(waveX - time * 2.5 + waveY * 0.3) * 0.5 + 0.5;
      const wave2 = Math.sin(waveX * 0.5 + time * 1.8 - waveY * 0.2) * 0.5 + 0.5;
      const wave3 = Math.cos(waveY * 0.15 - time * 1.2 + waveX * 0.4) * 0.5 + 0.5;

      // Combine waves — only show binary where the wave crests
      const combined = (wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2);
      const threshold = 0.62;

      if (combined > threshold) {
        const alpha = (combined - threshold) / (1 - threshold);
        const finalAlpha = Math.pow(alpha, 1.5) * 0.65;

        // Flip character occasionally for dynamic feel
        bc.flipTimer--;
        if (bc.flipTimer <= 0) {
          bc.char = Math.random() > 0.5 ? '1' : '0';
          bc.flipTimer = 80 + Math.random() * 200;
        }

        // Bright glow on wave crest peaks
        if (finalAlpha > 0.45) {
          ctx.fillStyle = `rgba(228, 255, 107, ${finalAlpha})`;
          ctx.shadowColor = '#d8fa55';
          ctx.shadowBlur = 6;
        } else {
          ctx.fillStyle = `rgba(216, 250, 85, ${finalAlpha * 0.7})`;
          ctx.shadowBlur = 0;
        }

        ctx.fillText(bc.char, bc.x, bc.y + charSize);
        ctx.shadowBlur = 0;
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* -------------------------------------------------------------
 * 7. Mechanical Signal Break Effect Trigger (CRT Flash FX)
 * ------------------------------------------------------------- */
function triggerSignalBreak() {
  const signalOverlay = document.getElementById('signal-break');
  if (!signalOverlay) return;

  signalOverlay.classList.remove('active');
  void signalOverlay.offsetWidth;
  signalOverlay.classList.add('active');
}

function initSignalBreakEffect() {
  setInterval(() => {
    if (Math.random() < 0.15) {
      triggerSignalBreak();
    }
  }, 9000);
}

/* -------------------------------------------------------------
 * 8. Sticky Sub-Nav Tracker for Services Page
 * ------------------------------------------------------------- */
function initStickySubnav() {
  const subnavLinks = document.querySelectorAll('.subnav-link');
  const sections = document.querySelectorAll('.service-showcase-section');
  if (!subnavLinks.length || !sections.length) return;

  subnavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        subnavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            link.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { rootMargin: '-30% 0px -50% 0px', threshold: 0.1 });

  sections.forEach(section => observer.observe(section));
}

/* -------------------------------------------------------------
 * 9. FAQ Accordion Handler
 * ------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => other.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
}

/* -------------------------------------------------------------
 * 10. Cases / Work Filter Handler
 * ------------------------------------------------------------- */
function initWorkFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');
  if (!filterBtns.length || !caseCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      caseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* -------------------------------------------------------------
 * 11. Contact Form Handler
 * ------------------------------------------------------------- */
function initContactForm() {
  const messageForm = document.getElementById('contact-message-form');
  const successMsg = document.getElementById('contact-form-success');
  if (!messageForm) return;

  messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (successMsg) {
      successMsg.style.display = 'block';
      messageForm.reset();
    }
  });
}

/* -------------------------------------------------------------
 * 12. Calendar Booking Modal Handler
 * ------------------------------------------------------------- */
function initCalendarModal() {
  const modal = document.getElementById('calendar-modal');
  const triggers = document.querySelectorAll('.open-calendar-trigger');
  const closeBtn = document.getElementById('close-modal-btn');
  const modalForm = document.getElementById('modal-booking-form');
  const modalSuccess = document.getElementById('modal-success-msg');

  if (!modal) return;

  triggers.forEach(trig => {
    trig.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (modalSuccess) {
        modalSuccess.style.display = 'block';
        modalForm.reset();
        setTimeout(() => {
          modal.classList.remove('open');
          modalSuccess.style.display = 'none';
        }, 2000);
      }
    });
  }
}

/* -------------------------------------------------------------
 * 14. Interactive Sri Lankan Flag Background Effect
 * ------------------------------------------------------------- */
function initInteractiveFlagBackground() {
  const flagContainers = document.querySelectorAll('.home-hero-flag-bg');
  if (!flagContainers.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  flagContainers.forEach(container => {
    container.innerHTML = `
      <div class="flag-layer base-flag"></div>
      <div class="flag-layer spotlight-flag"></div>
      <div class="flag-spotlight-glow"></div>
      <div class="flag-dark-overlay"></div>
    `;

    requestAnimationFrame(() => {
      container.classList.add('is-loaded');
    });

    if (prefersReducedMotion) return;

    const parentHero = container.closest('.home-hero-section, .page-hero') || container.parentElement;
    const baseFlag = container.querySelector('.base-flag');
    const spotlightFlag = container.querySelector('.spotlight-flag');

    let targetTx = 0;
    let targetTy = 0;
    let targetRot = 0;
    let currentTx = 0;
    let currentTy = 0;
    let currentRot = 0;
    let isHovered = false;

    function onMouseMove(e) {
      const rect = parentHero.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      const mousePx = (relX * 100).toFixed(2) + '%';
      const mousePy = (relY * 100).toFixed(2) + '%';
      container.style.setProperty('--mouse-x', mousePx);
      container.style.setProperty('--mouse-y', mousePy);

      const offsetX = (relX - 0.5) * 2;
      const offsetY = (relY - 0.5) * 2;

      targetTx = offsetX * 30;
      targetTy = offsetY * 18;
      targetRot = offsetX * 1.2;

      if (!isHovered) {
        isHovered = true;
        container.classList.add('is-hovered');
      }
    }

    function onMouseLeave() {
      isHovered = false;
      targetTx = 0;
      targetTy = 0;
      targetRot = 0;
      container.classList.remove('is-hovered');
    }

    function render() {
      currentTx += (targetTx - currentTx) * 0.06;
      currentTy += (targetTy - currentTy) * 0.06;
      currentRot += (targetRot - currentRot) * 0.06;

      const transformStr = `translate3d(${currentTx.toFixed(2)}px, ${currentTy.toFixed(2)}px, 0) rotate(${currentRot.toFixed(2)}deg)`;

      if (baseFlag) baseFlag.style.transform = transformStr;
      if (spotlightFlag) spotlightFlag.style.transform = transformStr;

      requestAnimationFrame(render);
    }

    parentHero.addEventListener('mousemove', onMouseMove, { passive: true });
    parentHero.addEventListener('mouseleave', onMouseLeave, { passive: true });

    render();
  });
}
