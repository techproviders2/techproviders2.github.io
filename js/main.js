/* ═══════════════════════════════════════════════════════════
   TechProviders — Main JavaScript
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ── Sticky nav ──────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile menu ─────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

function closeMenu() {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close when any nav link is tapped/clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ── Scroll reveal ───────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Animated counters ───────────────────────────────────── */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero__stats');
if (statsEl) counterObserver.observe(statsEl);

/* ── Portfolio filter ────────────────────────────────────── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const categories = card.dataset.category || '';
      const matches = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !matches);
    });
  });
});

/* ── Email confirmation validation ───────────────────────── */
const emailInput   = document.getElementById('email');
const confirmInput = document.getElementById('email_confirm');
const emailStatus  = document.getElementById('emailStatus');
const confirmStatus = document.getElementById('confirmStatus');
const emailFeedback = document.getElementById('emailFeedback');

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function validateEmails() {
  const email   = emailInput   ? emailInput.value.trim()   : '';
  const confirm = confirmInput ? confirmInput.value.trim() : '';

  // Validate primary email format
  if (emailInput) {
    if (email === '') {
      emailInput.classList.remove('is-valid', 'is-invalid');
      emailStatus.textContent = '';
    } else if (isValidEmail(email)) {
      emailInput.classList.add('is-valid');
      emailInput.classList.remove('is-invalid');
      emailStatus.textContent = '✓';
      emailStatus.style.color = 'var(--green)';
    } else {
      emailInput.classList.add('is-invalid');
      emailInput.classList.remove('is-valid');
      emailStatus.textContent = '✗';
      emailStatus.style.color = 'var(--red)';
    }
  }

  // Validate confirm field (only show feedback once user starts typing)
  if (confirmInput && confirm !== '') {
    if (email === confirm && isValidEmail(confirm)) {
      confirmInput.classList.add('is-valid');
      confirmInput.classList.remove('is-invalid');
      confirmStatus.textContent = '✓';
      confirmStatus.style.color = 'var(--green)';
      emailFeedback.textContent = 'Emails match';
      emailFeedback.className = 'email-feedback ok';
    } else {
      confirmInput.classList.add('is-invalid');
      confirmInput.classList.remove('is-valid');
      confirmStatus.textContent = '✗';
      confirmStatus.style.color = 'var(--red)';
      emailFeedback.textContent = email !== confirm ? 'Emails do not match' : 'Please enter a valid email';
      emailFeedback.className = 'email-feedback err';
    }
  } else if (confirmInput) {
    confirmInput.classList.remove('is-valid', 'is-invalid');
    confirmStatus.textContent = '';
    emailFeedback.textContent = '';
    emailFeedback.className = 'email-feedback';
  }
}

if (emailInput)   emailInput.addEventListener('input', validateEmails);
if (confirmInput) confirmInput.addEventListener('input', validateEmails);

/* ── Contact form — Web3Forms ────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Guard: confirm email must match before sending
    const emailVal   = emailInput   ? emailInput.value.trim()   : '';
    const confirmVal = confirmInput ? confirmInput.value.trim() : '';
    if (emailVal !== confirmVal || !isValidEmail(emailVal)) {
      if (confirmInput) {
        confirmInput.classList.add('is-invalid');
        confirmInput.classList.remove('is-valid');
        confirmStatus.textContent = '✗';
        confirmStatus.style.color = 'var(--red)';
      }
      emailFeedback.textContent = emailVal !== confirmVal
        ? 'Please make sure both emails match before sending.'
        : 'Please enter a valid email address.';
      emailFeedback.className = 'email-feedback err';
      confirmInput && confirmInput.focus();
      return;
    }

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite">
        <path d="M21 12a9 9 0 00-9-9" stroke-linecap="round"/>
      </svg>
      Sending…
    `;

    const formData = new FormData(contactForm);
    formData.delete('email_confirm'); // validation-only field, not needed in the email
    formData.append('access_key', '5cb1287a-bfc6-42e2-850f-2d260faa70d2');
    formData.append('subject', `New Enquiry — TechProviders Website`);
    formData.append('from_name', 'TechProviders Website');

    try {
      const res  = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
      const data = await res.json();

      if (data.success) {
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Message Sent!
        `;
        btn.style.background = 'linear-gradient(135deg, #10B981, #06B6D4)';
        contactForm.reset();
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = '';
          btn.disabled = false;
        }, 3500);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      btn.innerHTML = `Something went wrong — please email us directly`;
      btn.style.background = 'linear-gradient(135deg, #EF4444, #DC2626)';
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    }
  });
}

/* ── Smooth anchor scroll with nav offset ────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = nav.offsetHeight + 8;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Active nav link highlighting ────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? '#fff' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ── Spin keyframe for loading state ─────────────────────── */
const style = document.createElement('style');
style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(style);
