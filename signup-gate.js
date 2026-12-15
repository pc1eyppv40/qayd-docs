/* Hides the first-admin sign-up card when the project has public sign-ups closed.
   The server is the source of truth: GET /auth/v1/settings reports disable_signup. */
(function () {
  var URL = 'https://kdklpsfdidvnqojaemvc.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtka2xwc2ZkaWR2bnFvamFlbXZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNTc3NzgsImV4cCI6MjExMjkzMzc3OH0.oH4796RsI1QCaI4vK6N8wn0jGNj9Jq4Koz2SSL8QHXA';
  var closed = false;
  function hide() {
    if (!closed) return;
    var form = document.getElementById('signUpForm');
    if (!form) return;
    var box = form.closest ? form.closest('.login-role') : null;
    if (box && box.style.display !== 'none') box.style.display = 'none';
  }
  function watch() {
    var root = document.getElementById('loginScreen') || document.body;
    if (!root || !window.MutationObserver) return;
    new MutationObserver(hide).observe(root, { childList: true, subtree: true });
  }
  fetch(URL + '/auth/v1/settings', { headers: { apikey: KEY } })
    .then(function (r) { return r.json(); })
    .then(function (s) { closed = !!(s && s.disable_signup); hide(); })
    .catch(function () {});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { watch(); hide(); });
  else { watch(); hide(); }
})();
