// SIV Master — shared site behavior
document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Mark active nav link based on current page
  var here = (window.location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here || (here === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Generic "submit via fetch, show success message" handler
  // Works with Formspree-style endpoints (form action="https://formspree.io/f/XXXXXXX")
  // Falls back to a normal form submit if fetch/JS is unavailable.
  document.querySelectorAll('form[data-ajax="true"]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var action = form.getAttribute('action') || '';
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        // Endpoint not configured yet — let it submit normally so the user notices,
        // but warn in the console for the site owner.
        console.warn('SIV Master: form endpoint not configured yet. See README for setup steps.');
        return;
      }
      e.preventDefault();
      var data = new FormData(form);
      var successBox = form.parentElement.querySelector('.form-success');
      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }

      fetch(action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      }).then(function (response) {
        if (response.ok) {
          form.reset();
          form.style.display = 'none';
          if (successBox) { successBox.style.display = 'block'; }
        } else {
          alert('Something went wrong sending your message. Please email artooshghtr@gmail.com directly or try again.');
        }
      }).catch(function () {
        alert('Could not send right now. Please email artooshghtr@gmail.com directly or try again.');
      }).finally(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.label || 'Send'; }
      });
    });
  });

  // Footer year
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
