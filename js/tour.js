/* Card-to-project morph and Nova's 60-second tour. */
(() => {
  const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)');
  document.head.insertAdjacentHTML('beforeend', `<style>
::view-transition-group(pj){animation-duration:.55s;animation-timing-function:cubic-bezier(.2,.8,.2,1)}
::view-transition-old(pj),::view-transition-new(pj){height:100%;object-fit:cover;overflow:clip}
.tour-start{margin:0 0 20px}
.tour-on{outline:3px solid #48e3ff;outline-offset:6px;transform:translateY(-6px);transition:.4s}
.tour-box{position:fixed;left:50%;bottom:16px;translate:-50% 0;width:min(560px,94vw);z-index:60;padding:16px 20px;border-radius:16px;background:#0b1528;color:#f3f8ff;border:1px solid #48e3ff;box-shadow:0 20px 60px #0009}
.tour-box p{margin:6px 0}.tour-box button{font:inherit;margin-right:8px;padding:6px 14px;border-radius:8px;border:1px solid #48e3ff;background:none;color:inherit;cursor:pointer}
.tour-box i{display:block;height:3px;background:#48e3ff;margin-top:10px;animation:tourbar 18s linear forwards}@keyframes tourbar{from{width:0}to{width:100%}}
</style>`);

  const dialog = $('#project');
  let from = null;
  const can = () => document.startViewTransition && !calm.matches;
  document.addEventListener('click', e => {
    const card = e.target.closest('a.card[href^="#project/"]');
    if (card && can() && e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      e.preventDefault(); e.stopPropagation(); stop();
      from = card.querySelector('.cover');
      from.style.viewTransitionName = 'pj';
      document.startViewTransition(() => {
        from.style.viewTransitionName = '';
        history.pushState({portfolioDialog: true}, '', card.hash);
        dispatchEvent(new Event('hashchange'));
        dialog.style.viewTransitionName = 'pj';
      });
    } else if (from && can() && history.state?.portfolioDialog && e.target.closest('#project .close')) {
      e.preventDefault(); e.stopPropagation();
      const cover = from; from = null;
      document.startViewTransition(() => new Promise(done => {
        addEventListener('hashchange', () => { dialog.style.viewTransitionName = ''; cover.style.viewTransitionName = 'pj'; done(); }, {once: true});
        history.back();
      })).finished.finally(() => cover.style.viewTransitionName = '');
    }
  }, true);
  dialog.addEventListener('close', () => dialog.style.viewTransitionName = '');

  const stops = [
    ['honeypot', 'AI-Adaptive Honeypot', 'Caught 14 of 15 attack scenarios, up from 12.', 'Still misses one, and flags 2 of 7 harmless scenarios.'],
    ['concrete', 'Concrete strength', '3.49 MPa mean absolute error.', 'Tested on only 22 unseen records.'],
    ['careersaathi', 'CareerSaathi', '0.79 macro-F1, against 0.59 for a simple rule.', 'The data is synthetic, so real students may differ.']
  ];
  let box, timer, at;
  function stop() {
    clearTimeout(timer); box?.remove(); box = null;
    document.querySelector('.tour-on')?.classList.remove('tour-on');
  }
  function step(i) {
    at = i; stop();
    if (i >= stops.length) return $('#contact').scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth'});
    const [id, name, result, weak] = stops[i], card = $(`#recruiters a[href="#project/${id}"]`);
    card.classList.add('tour-on');
    card.scrollIntoView({block: 'center', behavior: calm.matches ? 'auto' : 'smooth'});
    box = document.createElement('div');
    box.className = 'tour-box'; box.setAttribute('role', 'status');
    box.innerHTML = `<b>Nova’s tour · ${i + 1} of 3 · ${name}</b><p>Result: ${result}</p><p>Weak spot: ${weak}</p><button data-n>${i < 2 ? 'Next' : 'Get in touch'}</button><button data-x>End tour</button>${calm.matches ? '' : '<i></i>'}`;
    box.onclick = e => { if (e.target.matches('[data-n]')) step(at + 1); if (e.target.matches('[data-x]')) stop(); };
    document.body.append(box);
    if (!calm.matches) timer = setTimeout(() => step(at + 1), 18000);
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') stop(); });
  const start = document.createElement('button');
  start.className = 'btn solid tour-start'; start.type = 'button'; start.textContent = '▶ Take the 60-second tour';
  start.onclick = () => {
    [...document.querySelectorAll('#projects button')].find(b => b.textContent.trim() === 'Recruiters')?.click();
    step(0);
  };
  $('#recruiters').before(start);
})();
