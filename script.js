(() => {
  'use strict';
  const findings = [
    {text:'In Indonesia, a large school-building programme increased schooling and later wages among exposed cohorts.',citation:'Esther Duflo · American Economic Review · 2001',topic:'Education & development',url:'https://www.aeaweb.org/articles?id=10.1257/aer.91.4.795'},
    {text:'In India, reserving village council leadership positions for women changed public investment toward infrastructure relevant to women’s needs.',citation:'Raghabendra Chattopadhyay & Esther Duflo · Econometrica · 2004',topic:'Gender & institutions',url:'https://www.povertyactionlab.org/sites/default/files/research-paper/65_Duflo_Women_as_Policy_Makers.pdf'},
    {text:'In Indonesian village road projects, raising the audit probability from 4% to 100% reduced missing expenditures by about 8 percentage points.',citation:'Benjamin A. Olken · Journal of Political Economy · 2007',topic:'Institutions & development',url:'https://www.nber.org/system/files/working_papers/w11753/w11753.pdf'}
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
