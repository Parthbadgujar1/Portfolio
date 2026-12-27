/* Interaction enhancements. All eight website links are ordinary, focusable links. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const all = selector => Array.from(document.querySelectorAll(selector));
  const rows = all('[data-site]'), prints = all('[data-print]');
  function select(key) {
    for (const row of rows) row.classList.toggle('current', row.dataset.site === key);
    for (const print of prints) print.classList.toggle('current', print.dataset.print === key);
  }
  for (const row of rows) {
    const activate = () => select(row.dataset.site);
    row.addEventListener('pointerenter', activate);
    row.addEventListener('focus', activate);
  }

  // Animate once on arrival. The content is visible without scripts or observers.
  if (!reduce.matches && typeof IntersectionObserver === 'function' && Element.prototype.animate) {
    const watcher = new IntersectionObserver(entries => {
      let n = 0;
      for (const item of entries) {
        if (!item.isIntersecting) continue;
        const el = item.target;
        watcher.unobserve(el);
        if (reduce.matches || el.matches(':focus-within') || item.boundingClientRect.top < 40) continue;
        const effect = el.animate([
          {opacity:.14, transform:'translate3d(0,20px,0)'},
          {opacity:1, transform:'translate3d(0,0,0)'}
        ], {duration:560,delay: Math.min(3,n++)*62,easing:'cubic-bezier(.16,.76,.22,1)',fill:'backwards'});
        el.addEventListener('focusin',()=>effect.finish(),{once:true});
      }
    },{rootMargin:'0px 0px 20px 0px'});
    const blocks = '.section-header, .card, .showroom, .lab-panel, .role, .portrait, .bio, .volume, .building, .contact h2, .gallery figure, .solar .two-col';
    for (const el of all(blocks)) {
      if (el.getBoundingClientRect().top > innerHeight*.95) watcher.observe(el);
    }
    reduce.addEventListener?.('change',()=>{if(reduce.matches)watcher.disconnect()});
  }

  // One composited update per frame. Native touch scrolling is left alone.
  for (const tile of all('.cover, .book-panel')) {
    let frame = 0, x = 0, y = 0;
    function update() {
      frame = 0;
      tile.style.setProperty('--tilt-x', (-5*y).toFixed(2)+'deg');
      tile.style.setProperty('--tilt-y', (6*x).toFixed(2)+'deg');
      tile.style.setProperty('--shine-x', (50 + 50*x).toFixed(1)+'%');
      tile.style.setProperty('--shine-y', (50 + 50*y).toFixed(1)+'%');
    }
    function clear() {
      if (frame) cancelAnimationFrame(frame);
      x = y = 0;
      update();
    }
    tile.addEventListener('pointermove',ev=>{
      if (reduce.matches || !fine.matches || ev.pointerType !== 'mouse') return;
      const r = tile.getBoundingClientRect();
      x = 2*(ev.clientX-r.left)/r.width-1;
      y = 2*(ev.clientY-r.top)/r.height-1;
      if (!frame) frame = requestAnimationFrame(update);
    }, {passive:true});
    tile.addEventListener('pointerleave',clear);
    tile.addEventListener('pointercancel',clear);
  }
})();
