(() => {
  'use strict';
  const nav = document.querySelector('header.site nav');
  const btn = nav && nav.querySelector('.menu-btn');
  if (!btn) return;
  const set = (open) => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.querySelectorAll('.navlinks a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
})();
(() => {
  'use strict';
  const findings = [
  {
    "text": "In northern Nigeria, the gender gap in grade-for-age narrowed by roughly a quarter of a grade in the four states with the longest exposure to the Girls’ Education Project Phase 3. States with shorter exposure showed no comparable pattern.",
    "citation": "Adebayo & Oladipupo · Social Sciences & Humanities Open · 2026",
    "topic": "Girls’ education & programme duration",
    "url": "https://www.sciencedirect.com/science/article/pii/S2590291126013653?via%3Dihub"
  },
  {
    "text": "In rural Zimbabwe, facilitated discussions about girls’ education increased enrollment and mathematics performance the following year, but did not improve literacy.",
    "citation": "Cotton, Nordstrom, Nanowski & Richert · World Bank Economic Review · 2025",
    "topic": "Education & social norms",
    "url": "https://academic.oup.com/wber/article/39/1/211/7674036"
  },
  {
    "text": "In Peru, the rollout of women’s justice centers reduced gender based violence by about 10% and improved children’s school attendance and test scores near the centers.",
    "citation": "Sviatschi & Trako · Journal of Development Economics · 2024",
    "topic": "Gender based violence & institutions",
    "url": "https://www.sciencedirect.com/science/article/pii/S0304387824000117"
  },
  {
    "text": "In northern Uganda, combining community monitoring training with project performance information increased household livestock holdings. Neither component alone produced that household gain.",
    "citation": "Fiala & Premand · Journal of Development Economics · 2026",
    "topic": "Institutions & development",
    "url": "https://www.sciencedirect.com/science/article/pii/S0304387825000884"
  },
  {
    "text": "In eastern Congo, a workfare trial improved labor market and savings outcomes 18 months later, with gains mainly driven by women, but found no change across 12 other economic and sociopolitical outcome families.",
    "citation": "Brandily, Mvukiyehe, Smets, van der Windt & Verpoorten · World Bank Economic Review · 2025",
    "topic": "Women’s employment & development",
    "url": "https://academic.oup.com/wber/article-abstract/39/3/711/7835003"
  }
];
  const box = document.querySelector('.research-notes');
  if (!box) return;
  const content = document.getElementById('note-content');
  const pause = document.getElementById('note-pause');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = Math.floor(Math.random() * findings.length);
  let paused = reducedMotion.matches;
  let timer;
  const render = () => {
    const item = findings[current];
    document.getElementById('note-text').textContent = item.text;
    document.getElementById('note-citation').textContent = item.citation;
    document.getElementById('note-topic').textContent = item.topic;
    document.getElementById('note-link').href = item.url;
    document.getElementById('note-count').textContent = `${current + 1} of ${findings.length}`;
    if (!reducedMotion.matches && content.animate) content.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:500});
  };
  const advance = () => { current = (current + 1 + Math.floor(Math.random() * (findings.length - 1))) % findings.length; render(); };
  const stop = () => { clearInterval(timer); timer = undefined; };
  const schedule = () => { stop(); if (!paused && !document.hidden && !box.matches(':hover') && !box.contains(document.activeElement)) timer = setInterval(advance,12000); };
  const syncPause = () => { pause.textContent = paused ? 'Play' : 'Pause'; pause.setAttribute('aria-pressed',String(paused)); };
  pause.addEventListener('click',()=>{ paused=!paused;syncPause();schedule(); });
  document.getElementById('note-next').addEventListener('click',()=>{advance();schedule();});
  box.addEventListener('mouseenter',stop);box.addEventListener('mouseleave',schedule);
  box.addEventListener('focusin',stop);box.addEventListener('focusout',()=>setTimeout(schedule,0));
  document.addEventListener('visibilitychange',schedule);
  reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){paused=true;syncPause();schedule();}});
  render();syncPause();schedule();
})();
