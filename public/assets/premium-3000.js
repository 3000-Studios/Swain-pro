/* 3000 Studios premium layer — laneB-20261217: equalizer + scroll reveal. No typing, click/voice-safe. */
(function(){if(window.__premium3000)return;window.__premium3000=1;
var eq=document.createElement('div');eq.className='p-eq';eq.setAttribute('aria-hidden','true');
for(var i=0;i<7;i++)eq.appendChild(document.createElement('i'));document.body.appendChild(eq);
var els=document.querySelectorAll('section,.card,article,.panel,.tile');
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('p-in');io.unobserve(e.target)}})},{threshold:.08});
els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top>innerHeight*.92){el.classList.add('p-reveal');io.observe(el)}});
})();
