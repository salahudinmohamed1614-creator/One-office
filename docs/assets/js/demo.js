/* ONE OFFICE – static demo (GitHub Pages): forms cannot be submitted */
(function () {
  'use strict';
  var css = '.demo-banner{background:#f47b20;color:#fff;text-align:center;font-weight:600;font-size:.9rem;padding:.55rem 1rem}' +
    '.demo-banner i{margin-right:.35rem}' +
    '.demo-msg{margin:0 0 .5rem;padding:.85rem 1rem;border-radius:12px;background:#ffedd5;color:#9a3412;font-weight:600;font-size:.95rem}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var text = 'This is a demo preview. Submitting forms and tracking requests works in the full PHP version of ONE OFFICE.';

  function showError(form, message) {
    var box = form.querySelector('.alert-error');
    if (!box) {
      box = document.createElement('div');
      box.className = 'alert alert-error';
      box.setAttribute('role', 'alert');
      form.insertBefore(box, form.firstChild);
    }
    box.textContent = message;
  }

  function demoLogin(form) {
    var user = (form.elements.username.value || '').trim();
    var pass = form.elements.password.value || '';
    if (!window.crypto || !window.crypto.subtle || !window.TextEncoder) {
      showError(form, 'This browser cannot open the demo. Please use a recent browser.');
      return;
    }
    window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(user + ':' + pass)).then(function (buf) {
      var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      if (hex === form.getAttribute('data-demo-login')) {
        try { sessionStorage.setItem('oo-demo-admin', '1'); } catch (err) {}
        window.location.href = form.getAttribute('data-demo-go');
      } else {
        form.elements.password.value = '';
        showError(form, 'Wrong username or password.');
      }
    });
  }

  document.addEventListener('submit', function (e) {
    var form = e.target;
    e.preventDefault();
    e.stopImmediatePropagation();
    // demo admin login: username + password are required (compared as a SHA-256 hash)
    if (form.getAttribute('data-demo-login')) {
      demoLogin(form);
      return;
    }
    // demo admin logout
    if (form.getAttribute('data-demo-logout')) {
      try { sessionStorage.removeItem('oo-demo-admin'); } catch (err) {}
      window.location.href = 'login.html';
      return;
    }
    var msg = form.querySelector('.demo-msg');
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'demo-msg';
      msg.setAttribute('role', 'status');
      msg.textContent = text;
      form.insertBefore(msg, form.firstChild);
    }
    var btn = form.querySelector('button[type=submit]');
    if (btn) { btn.disabled = false; }
    msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, true);
})();
