/* =========================================================
   Woody Stieffel – site scripts
   ========================================================= */

/* ---------- CONTACT FORM CONFIG — EDIT HERE ----------
   Default: FormSubmit (formsubmit.co) — free, no backend, no key.
   Messages are emailed to CONFIG.recipient.
   FIRST-TIME ACTIVATION: submit the form once from the live site. FormSubmit
   emails an activation link to the recipient. Click it once and the form is live.
   Tip: after activation, FormSubmit gives a random alias you can use in place of
   the email address so the address is not visible in the page source.
   Alternatives: provider 'web3forms' (needs an access key sent to the inbox
   you register) or 'formspree' (needs a form endpoint).
------------------------------------------------------- */
const CONFIG = {
  provider: 'formsubmit',                        // 'formsubmit' | 'web3forms' | 'formspree'
  recipient: 'paul.finch@olympusstoryhouse.com', // FormSubmit: where messages are delivered (or the random alias)
  accessKey: 'YOUR_WEB3FORMS_ACCESS_KEY_HERE',   // Web3Forms only
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID', // Formspree only
  fromName: 'Woody Stieffel Website'
};

(function () {
  // Footer year
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // Header turns solid after scrolling; mobile menu
  const header = document.getElementById('site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  const btn = document.getElementById('menu-btn'), menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', () => {
      const open = menu.hidden;            // currently closed -> opening
      menu.hidden = !open;
      header.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // ---------- Contact form ----------
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status'), submit = document.getElementById('submit-btn'),
        label = document.getElementById('submit-label'),
        success = document.getElementById('success-panel');

  const rules = {
    name:    v => v.trim().length >= 2 ? '' : 'Enter your name.',
    email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.',
    subject: v => v.trim().length >= 3 ? '' : 'Enter a subject.',
    message: v => v.trim().length >= 10 ? '' : 'Write at least 10 characters.'
  };
  const setErr = (n, m) => {
    const f = form.elements[n], p = form.querySelector(`[data-err="${n}"]`);
    if (p) p.textContent = m; f.setAttribute('aria-invalid', m ? 'true' : 'false');
  };
  Object.keys(rules).forEach(n => {
    form.elements[n].addEventListener('blur', e => setErr(n, rules[n](e.target.value)));
    form.elements[n].addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') setErr(n, rules[n](e.target.value)); });
  });
  const show = (msg, ok) => { status.textContent = msg; status.hidden = false; status.classList.toggle('ok', !!ok); };
  const loading = on => { submit.disabled = on; label.textContent = on ? 'Sending…' : 'Send message'; };

  form.addEventListener('submit', async e => {
    e.preventDefault(); status.hidden = true;
    let bad = null;
    Object.keys(rules).forEach(n => { const m = rules[n](form.elements[n].value); setErr(n, m); if (m && !bad) bad = n; });
    if (bad) { form.elements[bad].focus(); return; }
    if (form.elements.botcheck.checked) return; // honeypot

    const data = Object.fromEntries(new FormData(form).entries());
    delete data.botcheck;
    let url, payload;
    if (CONFIG.provider === 'formsubmit') {
      url = 'https://formsubmit.co/ajax/' + encodeURIComponent(CONFIG.recipient);
      payload = { name: data.name, email: data.email, message: data.message,
                  _subject: `[Website] ${data.subject}`, _replyto: data.email, _template: 'table', _captcha: 'false' };
    } else if (CONFIG.provider === 'formspree') {
      url = CONFIG.formspreeEndpoint; payload = data;
      if (url.includes('YOUR_FORM_ID')) return show('The form is not connected yet. Add your Formspree endpoint to CONFIG.formspreeEndpoint in assets/site.js.', false);
    } else {
      url = 'https://api.web3forms.com/submit';
      if (CONFIG.accessKey.startsWith('YOUR_')) return show('The form is not connected yet. Add your Web3Forms access key to CONFIG.accessKey in assets/site.js.', false);
      payload = { access_key: CONFIG.accessKey, from_name: CONFIG.fromName, ...data, subject: `[Website] ${data.subject}` };
    }
    loading(true);
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && String(json.success) !== 'false') {
        form.hidden = true; success.hidden = false; form.reset(); success.querySelector('h2').setAttribute('tabindex','-1'); success.querySelector('h2').focus();
      } else show((json.message ? json.message + ' ' : '') + 'The message did not send. Try again, or check the form settings in assets/site.js.', false);
    } catch (err) {
      show('The message did not send because the connection failed. Check your internet connection and send it again.', false);
    } finally { loading(false); }
  });
  document.getElementById('send-another')?.addEventListener('click', () => { success.hidden = true; form.hidden = false; status.hidden = true; });
})();
