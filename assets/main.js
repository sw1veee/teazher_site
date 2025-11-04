
// Year
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
});

// Mobile sheet
const sheet = document.getElementById('sheet');
function openSheet(){ sheet.classList.add('open'); }
function closeSheet(e){ if(!e || e.target===sheet) sheet.classList.remove('open'); }
window.openSheet = openSheet; window.closeSheet = closeSheet;

// Carousels (fix arrow logic, drag, keyboard)
function railMove(id, dir){
  const el = document.getElementById(id);
  if(!el) return;
  const firstCard = el.querySelector('.ach-card, .event-card, .card');
  const gap = 16;
  const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 320;
  el.scrollBy({ left: dir * step, behavior: 'smooth' });
}
window.railMove = railMove;

for (const id of ['ach','evt']) {
  const el = document.getElementById(id);
  if(!el) continue;
  let isDown=false, startX=0, scrollLeft=0;
  el.addEventListener('pointerdown', e=>{ isDown=true; startX=e.pageX; scrollLeft=el.scrollLeft; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointerup',   e=>{ isDown=false; });
  el.addEventListener('pointercancel', e=>{ isDown=false; });
  el.addEventListener('pointermove', e=>{ if(!isDown) return; const dx=e.pageX-startX; el.scrollLeft = scrollLeft - dx; });
  el.addEventListener('keydown', e=>{ if(e.key==='ArrowRight') railMove(id,1); if(e.key==='ArrowLeft') railMove(id,-1); });
  el.tabIndex=0;
  el.setAttribute('role','region');
  el.setAttribute('aria-label', id==='ach' ? 'Лента достижений' : 'Лента мероприятий');
}
