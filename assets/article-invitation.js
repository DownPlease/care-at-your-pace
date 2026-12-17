(() => {
  const body = document.querySelector('.article .body');
  const booking = document.querySelector('#booking');
  if (!body || !booking || typeof HTMLDialogElement === 'undefined') return;
  const key = 'articleInvitationSeen';
  let seen = false;
  try { seen = sessionStorage.getItem(key) === '1'; } catch (_) {}
  const remember = () => { seen = true; try { sessionStorage.setItem(key, '1'); } catch (_) {} };
  document.addEventListener('click', e => { if (e.target.closest('[data-book]')) remember(); }, true);
  if (seen) return;
  const style = document.createElement('style');
  style.textContent = '#article-invitation{box-sizing:border-box;width:calc(100% - 32px);max-width:480px;padding:24px;background:var(--surface-high);border:0;border-radius:var(--shape-xl);color:var(--on-surface)}#article-invitation::backdrop{background:#0000007a}#article-invitation .invite-close{float:right;display:grid;place-items:center;width:48px;height:48px;margin:-8px -8px 0 8px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--on-surface-variant);font-size:28px;cursor:pointer}#article-invitation .invite-close:hover{background:#1a1c1f14}#article-invitation h2{clear:both;font-size:28px;line-height:36px;font-weight:400;margin:8px 0 16px}#article-invitation p{color:var(--on-surface-variant);margin:0 0 24px}#article-invitation .btn{width:100%;border:0;cursor:pointer}';
  document.head.append(style);
  const invite = document.createElement('dialog');
  invite.id = 'article-invitation';
  invite.setAttribute('aria-labelledby', 'invite-title');
  invite.innerHTML = '<button type="button" class="invite-close" aria-label="Закрыть приглашение">×</button><span class="demo-label">Первая встреча</span><h2 id="invite-title">Хотите разобраться вместе?</h2><p>На бесплатной встрече можно познакомиться, обсудить ваш запрос и задать вопросы. 60 минут онлайн.</p><button type="button" class="btn invite-book">Записаться на знакомство</button>';
  document.body.append(invite);
  let previousFocus;
  invite.querySelector('.invite-close').addEventListener('click', () => invite.close());
  invite.addEventListener('click', e => { if (e.target === invite) { const r = invite.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) invite.close(); } });
  invite.addEventListener('close', () => { if (previousFocus && previousFocus.isConnected) previousFocus.focus(); });
  invite.querySelector('.invite-book').addEventListener('click', () => { invite.close(); document.querySelector('#article-booking [data-book="intro"]').click(); });
  function onScroll() {
    if (seen || booking.open || document.querySelector('dialog[open]')) return;
    const rect = body.getBoundingClientRect();
    if (rect.height > 0 && rect.top + rect.height / 2 <= window.innerHeight / 2) {
      remember(); window.removeEventListener('scroll', onScroll);
      previousFocus = document.activeElement; invite.showModal();
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
})();
