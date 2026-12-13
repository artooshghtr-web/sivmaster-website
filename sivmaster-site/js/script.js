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
        // The form endpoint is not configured. Do NOT post to it — the provider
        // answers with its own "form not found" error page and the enquiry is lost.
        // Instead, keep the visitor's answers and hand them a way to send them.
        e.preventDefault();
        showManualFallback(form);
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


  // Fallback when no form endpoint is configured: turn the filled-in form into a
  // ready-to-send email (and a phone number), so an enquiry is never silently lost.
  function showManualFallback(form) {
    var CONTACT_EMAIL = 'artooshghtr@gmail.com';
    var CONTACT_PHONE = '+905395861337';

    var lines = [];
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      if (!field.name || field.type === 'submit' || field.type === 'button') { return; }
      var value = (field.type === 'checkbox') ? (field.checked ? 'Yes' : 'No') : (field.value || '').trim();
      if (!value) { return; }
      var label = '';
      if (field.id) {
        var l = form.querySelector('label[for="' + field.id + '"]');
        if (l) { label = l.textContent.replace(/\s+/g, ' ').replace(/\*$/, '').trim(); }
      }
      if (!label) { label = field.name.replace(/_/g, ' '); }
      lines.push(label + ': ' + value);
    });

    var body = lines.join('\n');
    var subject = 'Course enquiry from the website';
    var mailto = 'mailto:' + CONTACT_EMAIL +
                 '?subject=' + encodeURIComponent(subject) +
                 '&body=' + encodeURIComponent(body);

    var box = form.parentElement.querySelector('.js-manual-fallback');
    if (!box) {
      box = document.createElement('div');
      box.className = 'form-success js-manual-fallback';
      form.parentElement.insertBefore(box, form);
    }
    box.innerHTML =
      '<h3 style="margin-top:0;">Almost there — one more tap</h3>' +
      '<p>Online booking is being set up. Your answers are saved below — send them ' +
      'with the button and you are booked in the queue. Nothing has been lost.</p>' +
      '<p style="margin:18px 0;">' +
        '<a class="btn btn-primary" href="' + mailto + '">Send by email</a>' +
        '<a class="btn btn-sky" style="margin-left:10px;" href="tel:' + CONTACT_PHONE + '">Call ' + CONTACT_PHONE + '</a>' +
      '</p>' +
      '<p style="font-size:0.9em;">If the button does nothing, copy the details below and email them to <strong>' + CONTACT_EMAIL + '</strong>.</p>' +
      '<textarea readonly rows="8" style="width:100%;font-family:inherit;font-size:0.9em;">' +
        body.replace(/</g, '&lt;') +
      '</textarea>';
    box.style.display = 'block';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    console.warn('SIV Master: form endpoint not configured — showed the manual fallback instead of losing the enquiry.');
  }

  // Footer year
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
