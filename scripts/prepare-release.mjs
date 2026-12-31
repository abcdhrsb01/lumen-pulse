// Builds www/index.html (Android release variant) from the web index.html.
// Difference vs web/test build: stages are NOT all open — they unlock by
// progression (localStorage stageUnlock), exactly as the v12 release layers
// already implement once the v13 test overrides are removed.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
let html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const must = (cond, msg) => { if (!cond) { console.error('prepare-release: ' + msg); process.exit(1); } };

// 1) drop the early test override
must(html.includes('<script>window.unlockedStage=function(){return 30;};</script>'), 'early override not found');
html = html.replace('<script>window.unlockedStage=function(){return 30;};</script>',
  '<script>/* release: stages unlock by progression */</script>');

// 2) replace the v13 "all stages open" block with progression locking
const start = html.indexOf('/* ---------- 3a) all stages open for testing ---------- */');
const endMarker = '/* ---------- 4) settings:';
const end = html.indexOf(endMarker);
must(start > 0 && end > start, 'v13 unlock block not found');
const releaseBlock = `/* ---------- 3a) RELEASE: stages unlock by progression ---------- */
function releaseUnlocked(){ return Math.max(1, Math.min(30, parseInt(LSget('stageUnlock')||'1',10)||1)); }
window.unlockedStage = releaseUnlocked;
function refreshStageLocks(){
  const un = releaseUnlocked();
  document.querySelectorAll('.stage-btn').forEach((b,i)=>{
    const n=i+1, locked=n>un;
    b.classList.toggle('locked',locked);
    b.setAttribute('aria-disabled',String(locked));
    const small=b.querySelector('small');
    const label=locked?'🔒':String(n);
    if(b.firstChild && b.firstChild.textContent!==label)
      b.innerHTML=label+(small?'<small>'+small.textContent+'</small>':'');
  });
  const sub=$('stagesSub');
  if(sub) sub.textContent=un+' / 30';
}
new MutationObserver(()=>refreshStageLocks()).observe($('stageGrid'),{childList:true});
/* one authoritative stage-click handler: locked stages cannot start */
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('.stage-btn');if(!b)return;
  const grid=$('stageGrid');const n=[...grid.children].indexOf(b)+1;
  if(n<1||n>30)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(n>releaseUnlocked()){ sUI(); return; }
  unlockAudio();sUI();X.stage=n;startRun('stage',DIFF);
},true);

`;
html = html.slice(0, start) + releaseBlock + html.slice(end);
must(!html.includes('All stages open'), 'test-open text remains');
must(!html.includes('unlockedStage=function(){return 30'), 'force-unlock remains');
mkdirSync(new URL('../www', import.meta.url), { recursive: true });
writeFileSync(new URL('../www/index.html', import.meta.url), html);
console.log('www/index.html written', html.length, 'bytes (release: progression-locked stages)');
