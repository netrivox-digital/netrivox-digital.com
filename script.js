const menu=document.getElementById('menu'),links=document.getElementById('links');menu.addEventListener('click',()=>{const v=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(v))});const dt=document.getElementById('dropToggle'),dd=document.getElementById('serviceDropdown');dt.addEventListener('click',()=>{const v=dd.classList.toggle('open');dt.setAttribute('aria-expanded',String(v))});document.getElementById('year').textContent=new Date().getFullYear();const c=document.getElementById('contactForm');if(c)c.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(c);location.href='mailto:subhan@netrivox.com?subject='+encodeURIComponent('Netrivox inquiry')+'&body='+encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n'+d.get('message'))});const n=document.getElementById('newsletter');n.addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsletterStatus').textContent='Coming Soon: newsletter signup is not connected yet. No email has been stored.'});const cookie=document.getElementById('cookie');try{if(!localStorage.getItem('netrivox-consent'))cookie.classList.remove('hidden')}catch(e){cookie.classList.add('hidden')}for(const id of ['accept','decline'])document.getElementById(id).addEventListener('click',()=>{try{localStorage.setItem('netrivox-consent',id)}catch(e){}cookie.classList.add('hidden')});
// Progressive enhancement: content remains visible if JavaScript is unavailable.
const motionItems=document.querySelectorAll('.reveal-on-scroll');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}})},{threshold:.08,rootMargin:'0px 0px 30px 0px'});
 motionItems.forEach((item,i)=>{item.dataset.delay=String(i%3);observer.observe(item)});
}else{motionItems.forEach(x=>x.classList.add('in-view'))}
const stageData=[
 ['Every journey starts with a signal.','A form submission or inquiry creates a contact record and starts a trackable customer journey.'],
 ['Know who needs attention.','Contacts move into clear stages so your team can prioritize the right conversations.'],
 ['Follow up without the busywork.','Configured workflows can send timely reminders and nurture messages based on each stage.'],
 ['Turn conversations into appointments.','Calendars and pipeline updates help teams coordinate the next step and continue the relationship.']
];
const stageButtons=document.querySelectorAll('.pipeline-option');
stageButtons.forEach(button=>button.addEventListener('click',()=>{
 const n=Number(button.dataset.stage);if(!Number.isInteger(n)||n<0||n>=stageData.length)return;
 stageButtons.forEach(b=>{const on=b===button;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
 const title=document.getElementById('stage-title'),desc=document.getElementById('stage-description'),label=document.getElementById('stage-label');
 if(title)title.textContent=stageData[n][0];if(desc)desc.textContent=stageData[n][1];if(label)label.textContent='Step '+(n+1)+' of 4';
 document.querySelectorAll('#flow-track span').forEach((s,i)=>s.classList.toggle('on',i<=n));
}));

// Progressive enhancement; effects never hide content or intercept clicks.
(()=>{const bar=document.getElementById('scroll-progress');if(!bar)return;let scheduled=false;const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';scheduled=false};window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});window.addEventListener('resize',update);update();if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('.card,.mini,.glass-panel').forEach(el=>el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');el.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')}))})();
