// Theme, menu, typing, scroll effects, lightbox, form
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),R=document.documentElement;
try{R.dataset.theme=localStorage.t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}
$('#theme').onclick=()=>{let t=R.dataset.theme=='dark'?'light':'dark';R.dataset.theme=t;try{localStorage.t=t}catch(e){}};
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
const W=['Physiotherapy educator','Community health and rehabilitation','Research guide','PhD scholar'];let w=0,c=0,d=1;
(function type(){$('#typed').textContent=W[w].slice(0,c+=d);let p=d>0?70:35;if(c==W[w].length){d=-1;p=1600}else if(!c){d=1;w=(w+1)%W.length}setTimeout(type,p)})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');io.unobserve(t);
t.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.level+'%');
t.querySelectorAll('[data-n]').forEach(n=>{let i=0;const s=setInterval(()=>{n.textContent=Math.min(i++,+n.dataset.n);if(i>+n.dataset.n)clearInterval(s)},90)})}),{threshold:.05});
$$('section').forEach(s=>{if(s.id!='home')s.classList.add('rv');io.observe(s)});
onscroll=()=>{$('#prog').style.width=scrollY/(R.scrollHeight-innerHeight)*100+'%';let id='';$$('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<160)id=s.id});$$('#menu a').forEach(a=>a.classList.toggle('on',a.hash=='#'+id))};
document.addEventListener('click',e=>{const b=e.target.closest('button,.btn');if(b){const s=document.createElement('span'),r=b.getBoundingClientRect();s.className='rip';s.style.left=e.clientX-r.left+'px';s.style.top=e.clientY-r.top+'px';b.append(s);setTimeout(()=>s.remove(),600)}
if(e.target.matches('.gal img')){$('#box img').src=e.target.src;$('#box').style.display='grid'}else if(e.target.closest('#box'))$('#box').style.display='none'});
onkeydown=e=>{if(e.key=='Escape')$('#box').style.display='none'};
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target;location.href='mailto:drpoojasoni298@gmail.com?subject='+encodeURIComponent('Website enquiry from '+f.n.value)+'&body='+encodeURIComponent(f.m.value+'\n\n'+f.e.value)};
