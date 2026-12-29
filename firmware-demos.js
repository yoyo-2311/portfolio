/* Coursework simulation interactions. */
(()=>{
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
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


})();
