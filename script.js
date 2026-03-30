// ===========================
//   MELEKHFAD FX — SCRIPTS
//   Code. Create. Conquer. ⚔️
// ===========================

// --- HAMBURGER MENU ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// --- CUSTOM CURSOR ---
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

document.addEventListener('mousedown', () => cursor.classList.add('clicked'));
document.addEventListener('mouseup', () => cursor.classList.remove('clicked'));

// --- TYPEWRITER EFFECT ---
const typeTarget = document.querySelector('.hero-content h1');
const words = ['We Create.', 'We Design.', 'We Deliver.'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  const current = words[wordIndex];

  if (isDeleting) {
    typeTarget.innerHTML = current.substring(0, charIndex - 1) +
      '<span class="cursor-blink">|</span>';
    charIndex--;
  } else {
    typeTarget.innerHTML = current.substring(0, charIndex + 1) +
      '<span class="cursor-blink">|</span>';
    charIndex++;
  }

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => isDeleting = true, 1800);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeWriter, isDeleting ? 60 : 100);
}

typeWriter();

// --- SCROLL FADE IN ANIMATIONS ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.service-card, .work-item, .about p, .contact p')
  .forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });

// --- STATS COUNTER ---
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + '+';
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number')
  .forEach(el => statsObserver.observe(el));

// --- NAVBAR SCROLL EFFECT ---
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.padding = '12px 60px';
    navbar.style.borderBottom = '1px solid rgba(139,0,255,0.3)';
  } else {
    navbar.style.padding = '20px 60px';
    navbar.style.borderBottom = '1px solid #2a2a2a';
  }
});

// --- BACK TO TOP BUTTON ---
const backToTop = document.createElement('button');
backToTop.innerHTML = '↑';
backToTop.classList.add('back-to-top');
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
// --- LOADING SCREEN ---
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2800);
});

// --- SKILL BARS ANIMATION ---
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        bar.style.width = bar.getAttribute('data-width') + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.about-skills')
  .forEach(el => skillObserver.observe(el));

// --- PORTFOLIO FILTER ---
const filterBtns = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    workItems.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.style.display = 'flex';
        item.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ===========================
// CONTACT FORM — FORMSPREE
// ===========================
const submitBtn = document.getElementById('submit-btn');
const formMsg   = document.getElementById('form-msg');

submitBtn.addEventListener('click', async () => {

  // Get values
  const name    = document.getElementById('contact-name').value.trim();
  const email   = document.getElementById('contact-email').value.trim();
  const service = document.getElementById('contact-service').value;
  const message = document.getElementById('contact-message').value.trim();

  // Validate
  if (!name || !email || !service || !message) {
    formMsg.textContent = '⚠️ Please fill in all fields before submitting.';
    formMsg.className   = 'form-msg error';
    return;
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    formMsg.textContent = '⚠️ Please enter a valid email address.';
    formMsg.className   = 'form-msg error';
    return;
  }

  // Loading state
  submitBtn.textContent = '⏳ Sending...';
  submitBtn.disabled    = true;
  formMsg.textContent   = '';

  try {
    const response = await fetch('https://formspree.io/f/xbdpooap', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name:    name,
        email:   email,
        service: service,
        message: message
      })
    });

    if (response.ok) {
      // Success
      formMsg.textContent = '✅ Message sent! I will get back to you within 24 hours.';
      formMsg.className   = 'form-msg success';
      submitBtn.textContent = '✅ Sent!';

      // Clear all fields
      document.getElementById('contact-name').value    = '';
      document.getElementById('contact-email').value   = '';
      document.getElementById('contact-service').value = '';
      document.getElementById('contact-message').value = '';

      // Reset button after 4 seconds
      setTimeout(() => {
        submitBtn.textContent = 'Start a Project →';
        submitBtn.disabled    = false;
      }, 4000);

    } else {
      const data = await response.json();
      throw new Error(data?.errors?.[0]?.message || 'Failed');
    }

  } catch (err) {
    formMsg.textContent = '❌ Something went wrong. Email me directly at melekhfadfx@gmail.com';
    formMsg.className   = 'form-msg error';
    submitBtn.textContent = 'Start a Project →';
    submitBtn.disabled    = false;
  }
});