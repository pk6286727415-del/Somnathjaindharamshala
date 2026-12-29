(()=>{const $=s=>[...document.querySelectorAll(s)],one=s=>document.querySelector(s),root=document.documentElement;
const link=m=>`https://wa.me/${window.WHATSAPP}?text=${encodeURIComponent(m)}`,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=u=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()};
$('.wa').forEach(a=>{a.href=link(a.dataset.m);a.target='_blank';a.rel='noopener'});
const nav=one('nav');one('#menu').onclick=()=>nav.classList.toggle('open');
const f=one('#f');if(f)f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));go(link(`Jai Jinendra, booking enquiry\nName: ${v.n}\nCheck-in: ${v.d}\nGuests: ${v.g}\nRoom: ${v.r} (${v.a})`))};
const lb=one('#lb');$('.ph').forEach(b=>b.onclick=()=>{lb.firstChild.src=b.firstChild.src;lb.showModal&&lb.showModal()});lb.onclick=()=>lb.close();
$('.words p').forEach(p=>p.innerHTML=p.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' '));
function scroll(){const y=scrollY,h=innerHeight;
one('#bar').style.transform=`scaleX(${y/(root.scrollHeight-h||1)})`;one('header').classList.toggle('small',y>40);
$('.words p').forEach(p=>{const s=[...p.children],k=(h*.85-p.getBoundingClientRect().top)/(h*.6);s.forEach((w,i)=>w.classList.toggle('lit',i<k*s.length))});
if(calm)return;
$('.tw').forEach(t=>t.style.transform=`translate3d(0,${Math.min(y,600)*.08}px,0)`);
one('.sun')&&(one('.sun').style.marginTop=y*.25+'px');
$('[data-par]').forEach(i=>i.style.translate=`0 ${i.parentNode.getBoundingClientRect().top*-.25}px`);
$('.hs').forEach(s=>{const r=s.getBoundingClientRect();if(!r.height)return;const k=Math.min(Math.max(-r.top/(r.height-h),0),1),t=s.querySelector('.track');t.style.transform=`translateX(${-k*Math.max(t.scrollWidth-innerWidth,0)}px)`})}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);
if('IntersectionObserver'in window){root.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
e.target.querySelectorAll('[data-c]').forEach(n=>{let a;const step=t=>{a=a||t;const p=Math.min((t-a)/1400,1);n.textContent=Math.round(n.dataset.c*p);p<1&&requestAnimationFrame(step)};requestAnimationFrame(step)})}),{threshold:.12});
$('.rv').forEach((x,i)=>{x.style.transitionDelay=(i%4)*.1+'s';io.observe(x)})}
$('.tilt,.stats div').forEach(c=>{c.onpointermove=e=>{if(calm||e.pointerType!='mouse')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*8}deg)`};c.onpointerleave=()=>c.style.transform=''});
const curtain=one('#curtain'),replay=c=>{curtain.className='';curtain.style.animation='none';curtain.offsetWidth;curtain.style.animation='';curtain.className=c};
const mains=$('main'),mark=n=>$('nav a').forEach(a=>a.classList.toggle('on',[`${n}.html`,`#${n}`].includes(a.getAttribute('href'))));
if(mains.length>1){ // preview: saare pages ek file mein
const show=()=>{const n=mains.some(m=>'#'+m.dataset.p==location.hash)?location.hash.slice(1):'index';mains.forEach(m=>m.hidden=m.dataset.p!=n);nav.classList.remove('open');mark(n);scrollTo({top:0,behavior:'instant'});scroll()};
addEventListener('hashchange',()=>{replay('');show()});show()}
else{mark(mains[0].dataset.p);scroll();
$('a[href$=".html"]').forEach(a=>a.onclick=e=>{if(calm||e.ctrlKey||e.metaKey)return;e.preventDefault();replay('close');setTimeout(()=>location.href=a.getAttribute('href'),230)});
addEventListener('pageshow',e=>e.persisted&&replay(''))}})();
document.querySelectorAll('.call').forEach(a=>a.href='tel:'+window.PHONE);
document.querySelectorAll('.qf').forEach(f=>f.onsubmit=e=>{e.preventDefault();const a=document.createElement('a');a.href=`https://wa.me/${window.WHATSAPP}?text=`+encodeURIComponent('Jai Jinendra, please check availability\n'+[...new FormData(f)].map(x=>x.join(': ')).join('\n'));a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()});
document.querySelectorAll('.th').forEach(t=>t.onclick=()=>t.closest('.rd').querySelector('.big1 img').src=t.firstChild.src);

document.querySelectorAll('[data-s]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById('more').scrollIntoView({behavior:'smooth'})});
(()=>{const h=document.querySelector('.hero h1');if(!h)return;const s=[...h.children];
function fit(){const cw=document.documentElement.clientWidth,m=innerWidth<861,hero=h.parentNode;
const u=Math.min(cw/100,Math.max(innerHeight-document.querySelector('header').offsetHeight,420)/55);
m?hero.style.removeProperty('--u'):hero.style.setProperty('--u',u+'px');
h.style.whiteSpace=m?'normal':'nowrap';h.style.fontSize='100px';
s.forEach(x=>{x.style.display=m?'table':'inline-block';x.style.margin=m?'0 auto':'';x.style.fontSize=''});
if(m)s.forEach(x=>{x.style.fontSize='100px';x.style.fontSize=93*cw/x.offsetWidth+'px'});
else h.style.fontSize=100*92*u/h.offsetWidth+'px'}
fit();document.fonts&&document.fonts.ready.then(fit);let w=innerWidth;document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',fit);let ih=innerHeight;addEventListener('resize',()=>{if(innerWidth!==w||(innerWidth>860&&innerHeight!==ih)){w=innerWidth;ih=innerHeight;fit()}})})();
