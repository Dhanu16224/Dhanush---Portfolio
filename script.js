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
