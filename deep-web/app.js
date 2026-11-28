const tabs=document.querySelectorAll('nav button'),pages=document.querySelectorAll('.page');
function show(id){tabs.forEach(t=>t.classList.toggle('on',t.dataset.p===id));pages.forEach(p=>p.classList.toggle('on',p.id===id));history.replaceState(null,'','#'+id)}
tabs.forEach(t=>t.onclick=()=>show(t.dataset.p));
show(location.hash.slice(1)||'filmes');
document.querySelectorAll('.stars').forEach(s=>s.textContent='★★★★☆');
let t=15,on=false,iv;const tm=document.getElementById('time'),bar=document.getElementById('bar'),pb=document.getElementById('pb');
const f=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function draw(){tm.textContent=f(t)+'/03:45';bar.style.width=(t/225*100)+'%'}
pb.onclick=()=>{on=!on;pb.textContent=on?'⏸':'▶';clearInterval(iv);if(on)iv=setInterval(()=>{t=(t+1)%226;draw()},1000)};draw();
document.getElementById('q').addEventListener('keydown',e=>{if(e.key==='Enter'){const v=e.target.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>c.style.display=!v||c.textContent.toLowerCase().includes(v)?'':'none')}});
