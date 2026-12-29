document.documentElement.classList.add('js');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.06,rootMargin:'0px 0px -20px 0px'});document.querySelectorAll('.reveal').forEach((el,i)=>{if(el.getBoundingClientRect().top>innerHeight-30){el.classList.add('pending');el.style.setProperty('--stagger',(i%3*65)+'ms');observer.observe(el)}})}
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu?.addEventListener('click',()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',on)});nav?.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
addEventListener('scroll',()=>{document.querySelector('#progress').style.width=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%'},{passive:true});
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('[data-category]').forEach(x=>{x.hidden=b.dataset.filter!=='All'&&x.dataset.category!==b.dataset.filter;if(!x.hidden)x.classList.add('visible')});let count=document.querySelector('.filter-count');if(count)count.textContent=document.querySelectorAll('[data-category]:not([hidden])').length+' selected projects'});
const dialog=document.querySelector('#lightbox');let lastPhoto;document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>{lastPhoto=b;dialog.querySelector('img').src=b.dataset.photo;dialog.showModal()});dialog?.querySelector('button').addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog?.addEventListener('close',()=>lastPhoto?.focus());
let pendingScroll=false;function scrollEffects(){pendingScroll=false;let y=scrollY;const hero=document.querySelector('.hero-visual');if(hero&&!reduced)hero.style.setProperty('--hero-y',Math.min(y*.09,55)+'px');let current='';document.querySelectorAll('main>section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.37)current=s.id});document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current));}
addEventListener('scroll',()=>{if(!pendingScroll){pendingScroll=true;requestAnimationFrame(scrollEffects)}},{passive:true});scrollEffects();

// Browser models of the submitted AVR coursework. No hardware or audio.
function stopwatchAdjust(t,step){
 const unit=Math.abs(step),limit=unit===3600?24:60;
 const old=Math.floor(t/unit)%limit,next=(old+Math.sign(step)+limit)%limit;
 return t+(next-old)*unit;
}
function parkingState(d){return {red:d<=20,green:d<=15,blue:d<=10,stop:d<=5}}
document.querySelectorAll('.firmware-demo').forEach(demo=>{
 const out=demo.querySelector('.digital'),state=demo.querySelector('.demo-state');
 if(demo.dataset.demo==='stopwatch'){
  let t=0,run=false,down=false,buzzer=false,last=performance.now(),carry=0;
  const fmt=n=>String(n).padStart(2,'0');
  function render(){out.textContent=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(fmt).join(':');state.textContent=(down?'Countdown':'Count up')+' · '+(run?'running':'paused')+(buzzer?' · buzzer active (silent)':'');demo.querySelector('[data-act=mode]').textContent=down?'Switch to count up':'Switch to countdown'}
  demo.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
   if(b.dataset.add){t=stopwatchAdjust(t,+b.dataset.add);buzzer=false}
   switch(b.dataset.act){case 'run':if(!run)last=performance.now();run=true;break;case 'pause':run=false;break;case 'reset':t=0;carry=0;buzzer=false;break;case 'mode':down=!down;buzzer=false;break}
   render();
  });
  setInterval(()=>{const now=performance.now();if(run){carry+=now-last;while(carry>=1000){carry-=1000;if(down){if(t>0)t--;else buzzer=true}else{t=(t+1)%86400;buzzer=false}}render()}last=now},100);
  render();
 }else{
  const slider=demo.querySelector('input'),leds=[...demo.querySelectorAll('[data-led]')];let pulse=true;
  function render(){const n=+slider.value,p=parkingState(n);out.textContent='Distance: '+n+' cm';leds.forEach(l=>l.classList.toggle('on',p[l.dataset.led]&&(!p.stop||pulse)));state.textContent=p.stop?'STOP · pulsing LEDs / buzzer (silent)':n<=20?'Obstacle nearby · buzzer off':'Clear · buzzer off'}
  slider.addEventListener('input',()=>{pulse=true;render()});if(!reduced)setInterval(()=>{if(+slider.value<=5){pulse=!pulse;render()}},200);render();
 }
});

// Keep the mobile overview scannable, and never autoplay presentation audio.
if(matchMedia('(max-width:760px)').matches){document.querySelectorAll('.coursework-fold,.credential-fold').forEach(d=>d.open=false)}
document.querySelectorAll('video[data-preview]').forEach(v=>{
 if(reduced||navigator.connection?.saveData){v.removeAttribute('autoplay');v.pause();return}
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){v.play().catch(()=>{})}else{v.pause()}}),{threshold:.35}).observe(v)}
});
