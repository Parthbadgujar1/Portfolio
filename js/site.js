/* Classic scripts keep project links and data available when opened locally. */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  const {projects, experience, skills, credentials, leadership, events} = portfolio;
  const records = new Map(projects.map(p => [p.id, p]));
  const esc = value => String(value).replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
  const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  const projectLink = (id, title) => '<a class="project-link" href="#project/' + esc(id) + '">' +
    esc(title || records.get(id).title) + ' ' + icon('upRight') + '</a>';
  const fmt = n => n.toLocaleString('en-US');
  const join = parts => parts.filter(Boolean).join(' · ');
  function fact(name, text, related) {
    return '<div class="fact"><strong>' + esc(name) + '</strong><p>' + esc(text) + '</p>' +
      (related ? projectLink(related) : '') + '</div>';
  }
  function when(date) {
    return date && new Date(date + 'T12:00:00Z').toLocaleDateString('en-GB',
      {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'});
  }

  byId('roles').innerHTML = experience.map(job => {
    const links = job.projects.map(id =>
      projectLink(id, ({vishx:'Company site', nirvona:'NirvoEdu', uora:'UORA', satya:'Satya Cabs',
        concrete:'Concrete strength'})[id])).join('');
    return '<article class="role"><span class="period">' + esc(job.period) + '</span>' +
      (job.current ? '<span class="current-label">Current</span>' : '') +
      '<h3>' + esc(job.organization) + '</h3><strong>' + esc(job.role) + '</strong>' +
      (job.summary ? '<p>' + esc(job.summary) + '</p>' : '') +
      (links ? '<div class="role-projects">' + links + '</div>' : '') + '</article>';
  }).join('');
  byId('offers').innerHTML = portfolio.offers.map(([company, domain, month]) =>
    '<div class="offer"><span><strong>' + esc(company) + '</strong><small>' + esc(domain) +
    '</small></span><span class="month">' + esc(month) + '</span></div>').join('');
  byId('toolkit').innerHTML = skills.map(s => fact(s.category, s.items.join(', '), s.relatedProject)).join('');
  byId('lead').innerHTML = leadership.map(item => '<li>' + esc(item) + '</li>').join('');
  byId('events').innerHTML = events.map(e => fact(e.name, join([e.work, e.type, when(e.date)]),e.relatedProject)).join('');
  byId('certs').innerHTML = credentials.map(c => fact(c.title, join([c.issuer, c.type, c.result, when(c.date)]))).join('');
  all('.count').forEach(el => el.textContent = projects.length);

  const nav = byId('nav');
  const burger = document.querySelector('.burger');
  const links = all('#nav a');
  function menu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.onclick = () => menu(!nav.classList.contains('open'));
  document.addEventListener('click', e => {
    if (!burger.contains(e.target) && nav.classList.contains('open')) menu(false);
  });
  document.addEventListener('focusin', e => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !burger.contains(e.target)) menu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      menu(false);
      burger.focus();
    }
    if (e.key === 'Tab' && !e.shiftKey && nav.classList.contains('open') && e.target === burger) {
      e.preventDefault();
      links[0].focus();
    }
  });
  let activeLink, sectionFrame;
  const sections = links.map(a=>byId(a.hash.slice(1)));
  function markSection() {
    sectionFrame = 0;
    const bottom = document.documentElement.scrollHeight - (scrollY + innerHeight) < 3;
    const current = bottom ? links[links.length - 1] :
      links.filter((a,i) => sections[i].getBoundingClientRect().top <= 130).pop();
    if (activeLink === current) return;
    activeLink = current;
    links.forEach(a => {
      if (a === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  function updateSection() {
    if (!sectionFrame) sectionFrame = requestAnimationFrame(markSection);
  }
  window.addEventListener('scroll', updateSection, {passive:true});
  window.addEventListener('resize', () => {
    if (innerWidth > 890) menu(false);
    markSection();
  });
  markSection();

  // Archive search and category filters are independent and survive a trip into a project.
  const archive = byId('archive'), reader = byId('project'), search = byId('search');
  const groups = ['All', ...new Set(projects.map(p => p.section))];
  const normalise = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const index = projects.map(p => normalise(join([p.title,p.section,p.status,p.role,
    p.technologies.join(' '),p.summary,p.note,p.progress,p.progress && 'work in progress', p.links.map(link => link.url).join(' '),...Object.values(p.caseStudy || {})])));
  const terms = index.map(line => new Set(line.split(/[^a-z0-9]+/)));
  let category = 0;
  byId('filters').innerHTML = groups.map((group,i) =>
    '<button data-group="' + i + '">' + esc(group) + '</button>').join('');
  const filters = all('[data-group]');
  function filter() {
    filters.forEach((b, i) => b.setAttribute('aria-pressed', String(i === category)));
    const words = normalise(search.value).trim().split(/\s+/);
    const matches = projects.filter((p, i) => (!category || p.section === groups[category]) &&
      words.every(word => /^[a-z0-9]{2}$/.test(word) ? terms[i].has(word) : index[i].includes(word)));
    byId('matches').textContent = matches.length === 0 ? 'No matches' :
      matches.length + (matches.length === 1 ? ' project' : ' projects');
    byId('results').innerHTML = matches.map((p, i) =>
      '<a class="item" href="#project/' + esc(p.id) + '"><span class="num">' +
      String(i + 1).padStart(2,'0') + '</span><span><b>' + esc(p.title) + '</b><small>' +
      esc(join([p.section, p.technologies.slice(0,3).join(', ')])) +
      '</small></span>' + icon('upRight') + '</a>'
    ).join('') || '<p>Try a different keyword or <button id="reset-search">clear the filters</button>.</p>';
    if (!matches.length) byId('reset-search').onclick = () => {
      category = 0;
      search.value = '';
      filter();
      search.focus();
    };
  }
  filters.forEach((b,i) => b.onclick = () => { category = i; filter(); });
  search.oninput = filter;
  filter();

  function externalLink(link) {
    const local = link.url === 'solar.html';
    if (!local && !/^https:\/\//.test(link.url)) return '';
    return '<a class="project-link" href="' + esc(link.url) + '"' +
      (local ? '' : ' target="_blank" rel="noopener"') + '>' +
      esc(link.label) + ' ' + icon(local ? 'arrow' : 'upRight') + '</a>';
  }
  function photo(src, alt) {
    return '<a class="enlarge" href="' + esc(src) + '" target="_blank" rel="noopener">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '"></a>';
  }
  function chart(p) {
    return p.chart ? photo(p.chart[document.documentElement.dataset.theme], p.chart.alt) : '';
  }
  function comparison(p) {
    if (!p.comparison) return '';
    const values = p.comparison.rows.map(([label, amount, width]) =>
      '<div class="value-row"><span>' + esc(label) + '</span><strong>' + esc(amount) +
      '</strong><div aria-hidden="true"><i style="width:' + Number(width) + '%"></i></div></div>').join('');
    return '<figure class="comparison"><figcaption>' + esc(p.comparison.label) + '</figcaption>' + values + '</figure>';
  }
  function read(p) {
    const study = p.caseStudy;
    const tags = p.technologies.map(t => '<span>' + esc(t) + '</span>').join('');
    const body = study ?
      '<p class="subtitle">' + esc(study.question) + '</p><h3>What I worked on</h3><p>' +
      esc(study.work) + '</p><h3>Results</h3><p>' + esc(study.result) + '</p>' +
      (p.chart ? '<div id="chart">' + chart(p) + '</div>' : '') + comparison(p) +
      '<h3>How I checked it</h3><p>' + esc(study.evaluation) +
      '</p><h3>Limitations</h3><p>' + esc(study.limitation) + '</p>' :
      '<p class="subtitle">' + esc(p.summary) + '</p>' +
        (p.note ? '<h3>' + (p.id === 'doraha' ? 'My proposed role' : 'Scope') + '</h3><p>' + esc(p.note) + '</p>' : '');
    const visit = p.links.find(l=>l.label==='Visit website' && l.url.startsWith('https://'));
    const invite = p.invite ? '<aside class="invite"><h3>How we could collaborate</h3><p>' +
      esc(p.invite) + '</p><a class="text-btn" href="mailto:parthbadgujar1@gmail.com?subject=' +
      encodeURIComponent('Collaboration on ' + p.title) + '">Discuss ' + esc(p.title) + ' ' + icon('upRight') + '</a></aside>' : '';
    const references = p.links.filter(l=>l!==visit);
    const launch = visit ? '<a class="btn solid launch" href="' + esc(visit.url) +
      '" target="_blank" rel="noopener noreferrer">Visit website ' + icon('upRight') + '</a>' : '';
    const print = p.art && !p.image ? '<div class="web-visual"><img src="' + esc(p.art) + '" width="800" height="640" alt=""></div>' : '';
    const img = p.image ? photo(p.image, p.id === 'solar' ? 'Our solar tracker prototype' : p.title + ' website') : '';
    byId('project-content').innerHTML =
      '<p class="eyebrow">' + esc(join([p.section, study && 'Case study'])) + '</p>' +
      '<h2 id="project-title">' + esc(p.title) + '</h2><p class="byline">' +
      esc(join([...new Set([p.status, p.role])])) + '</p><div class="mini-tags">' + tags + '</div>' +
      body + invite + launch + print + img + (references.length ? '<div class="project-links">' + references.map(externalLink).join('') + '</div>' : '');
  }

  // Native dialogs manage containment and Escape. Hash links also work on file://.
  const isModal = hash => hash === '#archive' || hash.startsWith('#project/');
  let baseHash = isModal(location.hash) ? '' : location.hash;
  let previousResult = null;
  let position = 0;
  function show(dialog) {
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function close(dialog) { if (dialog.open) dialog.close(); }
  function route() {
    const hash = location.hash;
    const record = hash.startsWith('#project/') && records.get(hash.slice(9));
    if (record) {
      if (archive.open) {
        position = archive.scrollTop;
        previousResult = archive.querySelector('a[href="' + hash + '"]') || document.activeElement;
      }
      close(archive);
      read(record);
      show(reader);
    } else if (hash === '#archive') {
      close(reader);
      show(archive);
      if (previousResult && archive.contains(previousResult)) {
        previousResult.focus({preventScroll:true});
        archive.scrollTop = position;
      }
      previousResult = null;
    } else {
      close(archive);
      close(reader);
      previousResult = null;
      baseHash = hash;
      if (hash === '#skills' || hash === '#selections') byId(hash.slice(1)).open = true;
      if (['#events','#lead','#certs'].includes(hash)) byId(hash.slice(1)).closest('details').open = true;
    }
    window.dispatchEvent(new CustomEvent('portfolio-modal', {detail:archive.open || reader.open}));
  }
  function replaceHash(hash) {
    try {
      history.replaceState(hash === '#archive' ? history.state : null, '', location.href.split('#')[0] + hash);
    } catch {
      location.replace(hash || '#top');
      return;
    }
    route();
  }
  function dismiss() {
    if (history.state?.portfolioDialog) history.back();
    else replaceHash(baseHash);
  }
  function openDialog(hash) {
    try {
      history.pushState({portfolioDialog:true}, '', hash);
    } catch {
      location.hash = hash;
      return;
    }
    route();
  }
  all('[data-archive]').forEach(button => button.onclick = () => openDialog('#archive'));
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#project/"]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    openDialog(link.hash);
  });
  byId('all').onclick = () => {
    if (previousResult && history.state?.portfolioDialog) history.back();
    else {
      search.value = '';
      category = 0;
      filter();
      replaceHash('#archive');
    }
  };
  all('.close').forEach(b => b.onclick = dismiss);
  [archive,reader].forEach(d => {
    d.addEventListener('cancel', e => { e.preventDefault(); dismiss(); });
    d.addEventListener('click', e => {
      if (e.target !== d) return;
      const rect = d.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dismiss();
    });
  });
  window.addEventListener('palette', () => {
    const p = records.get(location.hash.slice(9));
    if (reader.open && p?.chart) byId('chart').innerHTML = chart(p);
  });
  window.addEventListener('hashchange', route);
  route();


  // A dot represents one trial or one labelled illicit transaction. Position shows
  // grouping by outcome, not the order of the original observations.
  const scenarios = [
    {id:'honeypot', title:'Did the behaviour model catch more attacks?',
      note:'Each dot is one trial. I repeated 15 attack scenarios and seven harmless ones 100 times each. Recall is the share of attacks detected.',
      labels:['Baseline','With model'], type:'Controlled trials'},
    {id:'mulering', title:'Did the detector hold up over time?',
      note:'I compared two test windows from the Elliptic Bitcoin dataset. Each dot is a labelled illicit transaction. Both windows use the same transaction-only model.',
      labels:['Steps 35–42','Steps 43–49'], type:'Illicit transactions'}
  ];
  let experiment = 0;
  const selected = [1,0];
  const tabs = all('[data-lab]');
  // A single SVG path per outcome avoids creating 2,200 DOM nodes per switch.
  // Very short segments with round caps draw one distinct dot per observation.
  const charts = new Map();
  function plot(outcomes) {
    const total = outcomes.reduce((sum, o) => sum + o[1], 0);
    const dots = byId('dots');
    const columns = experiment === 0 ? 55 : total === 169 ? 13 : 46;
    const dx = columns === 55 ? 11 : 13;
    const width = dx * (columns + Math.floor((columns - 1) / 5) * (experiment ? 0 : .35));
    const height = 10 * Math.ceil(total / columns) + (experiment ? 0 : 7);
    const signature = outcomes.map(row => row[1]).join('-');
    if (!charts.has(signature)) {
      let cursor = 0;
      const points = outcomes.map(([, count, color]) => {
        if (!count) return '';
        let d = '';
        for (let i=0; i<count; i++,cursor++) {
          const col = experiment ? cursor % columns : Math.floor(cursor / 100) % 11 * 5 + cursor % 5;
          const row = experiment ? Math.floor(cursor / columns) : Math.floor(cursor / 1100) * 20 + Math.floor(cursor / 5) % 20;
          const x = Math.round(dx * (col + .5 + (experiment ? 0 : Math.floor(col / 5) * .35)));
          const y = 10 * row + 5 + (!experiment && row >= 20 ? 7 : 0);
          d += 'M' + x + ' ' + y + 'h.01';
        }
        return '<g stroke="var(--' + color + ')"><path d="' + d + '"/></g>';
      }).join('');
      charts.set(signature, '<svg aria-hidden="true" fill="none" stroke-width="6.6" stroke-linecap="round" viewBox="0 0 ' +
        width + ' ' + height + '">' + points + '</svg>');
    }
    dots.innerHTML = charts.get(signature);
    dots.classList.toggle('late', columns === 13);
    const caption = outcomes.map(([label, count]) => label + ' ' + fmt(count)).join(', ');
    dots.setAttribute('aria-label', scenarios[experiment].type + ' grouped by outcome. ' + caption + '.');
    byId('lab-size').textContent = fmt(total) + ' dots';
    byId('key').innerHTML = outcomes.map(([label,count,color]) =>
      '<span><i style="--col:var(--' + color + ')"></i>' + label + '<b>' + fmt(count) + '</b></span>'
    ).join('');
  }
  function compare(choice) {
    selected[experiment] = choice;
    const project = records.get(scenarios[experiment].id);
    const metrics = project.metrics;
    all('[data-variant]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === choice)));
    let hits, misses, note, outcomes;
    if (experiment === 0) {
      hits = choice ? metrics.detectionsWithBehaviourModel : metrics.originalDetections;
      misses = metrics.positiveTrials - hits;
      outcomes = [['Detected', hits, 'mint'], ['Missed', misses, 'accent'],
        ['False alarms', metrics.falseAlarmsPerRun, 'amber'],
        ['Cleared', metrics.benignTrials - metrics.falseAlarmsPerRun, 'gray']];
      note = choice ? 'The model caught 2 more of 15 attack scenarios (200 more trials). Both runs still flagged 2 of 7 harmless scenarios.' :
        'The baseline caught 1,200 attacks and missed 300. It also flagged 200 harmless trials.';
    } else {
      const window = metrics.windows[choice];
      hits = window.detected;
      misses = window.missed;
      outcomes = [['Detected', hits, 'mint'], ['Missed', misses, 'accent']];
      note = choice ? 'The detector missed all 169 illicit transactions in this window. Its overall recall of 72.39% hides that drop.' :
        'The detector caught 784 of 914 illicit transactions in the earlier window. Compare that with the next seven steps.';
    }
    byId('lab-score').textContent = (100 * hits / (hits + misses)).toFixed(experiment && hits ? 2 : 1) + '% recall';
    byId('lab-meaning').textContent = note;
    byId('lab-source').href = project.links[experiment ? 1 : choice + 1].url;
    plot(outcomes);
    if (byId('lab-score').animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      byId('lab-score').animate([{transform:'translateY(6px)',opacity:.45},{transform:'none',opacity:1}], {duration:280,easing:'ease-out'});
    }
  }
  function selectExperiment(value) {
    experiment = value;
    const test = scenarios[value];
    tabs.forEach((b,i) => b.setAttribute('aria-pressed', String(i === value)));
    byId('lab-title').textContent = test.title;
    byId('lab-sub').textContent = test.note;
    byId('lab-case').href = '#project/' + test.id;
    byId('lab-type').textContent = test.type;
    byId('variants').innerHTML = test.labels.map((label,i) =>
      '<button data-variant="' + i + '">' + label + '</button>').join('');
    all('[data-variant]').forEach((b, i) => b.onclick = () => compare(i));
    compare(selected[value]);
  }
  tabs.forEach((b,i) => b.onclick = () => selectExperiment(i));
  selectExperiment(0);

  const copy = byId('copy'), notice = byId('notice');
  let timer;
  copy.onclick = async () => {
    const address = document.querySelector('.email a').getAttribute('href').slice(7);
    let copied = false;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      const area = document.createElement('textarea');
      area.value = address;
      area.className = 'copy-area';
      area.setAttribute('readonly', '');
      document.body.append(area);
      area.select();
      try { copied = document.execCommand('copy'); } catch {}
      area.remove();
      copy.focus({preventScroll:true});
    }
    notice.textContent = copied ? 'Email address copied.' : 'Select the email address above to copy it.';
    clearTimeout(timer);
    timer = setTimeout(() => { notice.textContent = ''; }, 4500);
  };
})();
