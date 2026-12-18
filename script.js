// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
var menuBtn = document.getElementById('menuBtn');
var nav = document.getElementById('nav');
menuBtn.addEventListener('click', function () {
  var open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', function (e) {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Light / dark theme (remembers the choice)
var root = document.documentElement;
try {
  var saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);
} catch (e) {}

document.getElementById('themeBtn').addEventListener('click', function () {
  var isDark = root.getAttribute('data-theme') === 'dark' ||
    (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  var next = isDark ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Copy email button
var copyBtn = document.getElementById('copyMail');
copyBtn.addEventListener('click', function () {
  var mail = 'dhanushkumarin24@gmail.com';
  var done = function () {
    copyBtn.textContent = 'Copied';
    setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1500);
  };
  if (navigator.clipboard) {
    navigator.clipboard.writeText(mail).then(done);
  } else {
    done();
  }
});

// ===== Meta Pixel events =====
function trackEvent(name, params, custom) {
  if (typeof fbq !== 'function') return;
  if (custom) { fbq('trackCustom', name, params || {}); }
  else { fbq('track', name, params || {}); }
}

function onClick(selector, fn) {
  var el = document.querySelector(selector);
  if (el) el.addEventListener('click', fn);
}

// Contact events
onClick('a[href^="https://wa.me"]', function () {
  trackEvent('Contact', { method: 'WhatsApp' });
});
onClick('a[href^="tel:"]', function () {
  trackEvent('Contact', { method: 'Phone' });
});
onClick('a[href^="mailto:"]', function () {
  trackEvent('Contact', { method: 'Email' });
});
onClick('#copyMail', function () {
  trackEvent('Contact', { method: 'Copy Email' });
});

// Custom event: Contact me button
onClick('.cta a.ghost', function () {
  trackEvent('ContactMeClick', { location: 'Hero' }, true);
});

// ViewContent: when Projects section is seen (fires once)
var projects = document.getElementById('projects');
if (projects && 'IntersectionObserver' in window) {
  var seen = false;
  new IntersectionObserver(function (entries) {
    if (!seen && entries[0].isIntersecting) {
      seen = true;
      trackEvent('ViewContent', { content_name: 'Projects Section' });
    }
  }, { threshold: 0.3 }).observe(projects);
}

// ===== Lead event: contact form =====
var leadForm = document.getElementById('leadForm');
if (leadForm) {
  leadForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = document.getElementById('leadMsg');
    var endpoint = ''; // optional: Formspree URL inga podalaam

    var done = function () {
      trackEvent('Lead', { content_name: 'Portfolio Contact Form' });
      msg.textContent = 'Thanks! I will get back to you soon.';
      leadForm.reset();
    };

    if (endpoint) {
      fetch(endpoint, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(leadForm) })
        .then(function (r) { if (r.ok) { done(); } else { msg.textContent = 'Something went wrong. Please try again.'; } })
        .catch(function () { msg.textContent = 'Network error. Please try again.'; });
    } else {
      done();
    }
  });
}
