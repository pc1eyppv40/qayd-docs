/* qayd extras: follows the project's public-signup setting, and adds the missing sign-out control. */
(function () {
  var URL = 'https://kdklpsfdidvnqojaemvc.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtka2xwc2ZkaWR2bnFvamFlbXZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNTc3NzgsImV4cCI6MjExMjkzMzc3OH0.oH4796RsI1QCaI4vK6N8wn0jGNj9Jq4Koz2SSL8QHXA';
  var closed = false;

  function hideSignup() {
    if (!closed) return;
    var form = document.getElementById('signUpForm');
    if (!form) return;
    var box = form.closest ? form.closest('.login-role') : null;
    if (box && box.style.display !== 'none') box.style.display = 'none';
  }

  function addLogout() {
    var actions = document.querySelector('.top-actions');
    if (!actions || document.getElementById('btnLogout')) return;
    var b = document.createElement('button');
    b.id = 'btnLogout';
    b.type = 'button';
    b.className = 'btn btn-ghost btn-sm';
    b.title = 'تسجيل الخروج';
    b.textContent = 'خروج';
    b.addEventListener('click', function () {
      if (b.disabled) return;
      b.disabled = true;
      b.textContent = '…';
      var done = function () { location.reload(); };
      try {
        var c = window.supabase.createClient(URL, KEY, { auth: { storageKey: 'qayd-auth', persistSession: true, autoRefreshToken: false } });
        c.auth.signOut().then(done, done);
      } catch (e) { try { localStorage.removeItem('qayd-auth'); } catch (x) {} done(); }
    });
    actions.appendChild(b);
  }

  function apply() { hideSignup(); addLogout(); }

  function watch() {
    if (!window.MutationObserver) return;
    new MutationObserver(apply).observe(document.body, { childList: true, subtree: true });
  }

  fetch(URL + '/auth/v1/settings', { headers: { apikey: KEY } })
    .then(function (r) { return r.json(); })
    .then(function (s) { closed = !!(s && s.disable_signup); apply(); })
    .catch(function () {});

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { watch(); apply(); });
  else { watch(); apply(); }
})();
