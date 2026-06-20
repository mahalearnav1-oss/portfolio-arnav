// ============================================
// ARNAV MAHALE — PORTFOLIO INTERACTIVITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  initScrollProgressBar();
  initSmoothScroll();
  initMobileMenu();
  initBackToTopButton();
  initScrollAnimations();
  initSkillBarsAnimation();
  initFormValidation();
  initProjectCardInteraction();
  initExpandableSections();
});

// ── SCROLL PROGRESS BAR ──
function initScrollProgressBar() {
  let progressBar = document.getElementById('scroll-progress');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    document.body.appendChild(progressBar);
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  });
}

// ── SMOOTH SCROLL ANIMATIONS ──
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── MOBILE HAMBURGER MENU ──
function initMobileMenu() {
  const nav = document.querySelector('nav');
  const navLinks = document.querySelector('.nav-links');
  
  // Create hamburger if not exists
  if (!document.querySelector('.hamburger')) {
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
      <span></span>
      <span></span>
      <span></span>
    `;
    
    const navInner = document.querySelector('.nav-inner');
    navInner.appendChild(hamburger);
    
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('mobile-active');
    });
    
    // Close menu when link clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('mobile-active');
      });
    });
  }
}

// ── BACK-TO-TOP BUTTON ──
function initBackToTopButton() {
  let backToTopBtn = document.getElementById('back-to-top');
  
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.innerHTML = '↑ Top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── SCROLL ANIMATIONS (Fade-in on scroll) ──
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

  // Observe sections, cards, and other content
  document.querySelectorAll('section, .project-card, .card, .skill-group').forEach(el => {
    if (!el.classList.contains('hero')) {
      observer.observe(el);
    }
  });
}

// ── ANIMATED SKILL BARS ──
function initSkillBarsAnimation() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        animateSkillBar(entry.target);
        entry.target.dataset.animated = 'true';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-fill').forEach(bar => {
    observer.observe(bar);
  });
}

function animateSkillBar(bar) {
  const width = bar.style.width;
  bar.style.width = '0';
  setTimeout(() => {
    bar.style.transition = 'width 1s ease-out';
    bar.style.width = width;
  }, 100);
}

// ── FORM VALIDATION ──
function initFormValidation() {
  const form = document.querySelector('.contact-form-side');
  if (!form) return;

  const inputs = form.querySelectorAll('input, textarea');
  const submitBtn = form.querySelector('[type="submit"]') || document.createElement('button');

  if (!form.querySelector('[type="submit"]')) {
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-accent';
    submitBtn.textContent = 'Send Message';
    form.appendChild(submitBtn);
  }

  inputs.forEach(input => {
    input.addEventListener('input', () => validateInput(input));
    input.addEventListener('blur', () => validateInput(input));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    inputs.forEach(input => {
      if (!validateInput(input)) isValid = false;
    });

    if (isValid) {
      showFormFeedback(form, 'success', 'Message sent! Thank you for reaching out.');
      form.reset();
      inputs.forEach(input => input.classList.remove('valid', 'invalid'));
    } else {
      showFormFeedback(form, 'error', 'Please fill all fields correctly.');
    }
  });
}

function validateInput(input) {
  const value = input.value.trim();
  const isEmail = input.type === 'email';
  
  let isValid = false;
  
  if (isEmail) {
    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  } else {
    isValid = value.length > 0;
  }

  input.classList.toggle('valid', isValid);
  input.classList.toggle('invalid', !isValid && input.value !== '');
  
  return isValid || input.value === '';
}

function showFormFeedback(form, type, message) {
  let feedback = form.querySelector('.form-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = 'form-feedback';
    form.insertBefore(feedback, form.firstChild);
  }

  feedback.className = `form-feedback form-${type}`;
  feedback.textContent = message;
  feedback.style.display = 'block';

  if (type === 'success') {
    setTimeout(() => {
      feedback.style.display = 'none';
    }, 4000);
  }
}

// ── PROJECT CARD INTERACTION ──
function initProjectCardInteraction() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
}

// ── EXPANDABLE SECTIONS ──
function initExpandableSections() {
  document.querySelectorAll('[data-expandable]').forEach(section => {
    const header = section.querySelector('[data-expand-trigger]');
    const content = section.querySelector('[data-expand-content]');
    
    if (!header || !content) return;

    header.style.cursor = 'pointer';
    let isExpanded = false;

    header.addEventListener('click', () => {
      isExpanded = !isExpanded;
      content.style.maxHeight = isExpanded ? content.scrollHeight + 'px' : '0';
      section.classList.toggle('expanded');
      header.classList.toggle('active');
    });
  });
}

// ── BUTTON RIPPLE EFFECT ──
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// ── PARALLAX EFFECT FOR HERO ──
function initParallaxEffect() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroElements = hero.querySelectorAll('h1, .hero-sub, .hero-cta');
    heroElements.forEach((el, index) => {
      el.style.transform = `translateY(${scrollY * (0.3 + index * 0.1)}px)`;
    });
  });
}

// ── ACTIVE NAV LINK HIGHLIGHTING ──
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 200) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(currentSection)) {
        link.classList.add('active');
      }
    });
  });
}

// Initialize parallax and active link update
document.addEventListener('DOMContentLoaded', function() {
  initParallaxEffect();
  updateActiveNavLink();
});
