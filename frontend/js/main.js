const menu=document.getElementById('menu'),links=document.getElementById('links');menu.addEventListener('click',()=>links.classList.toggle('open'));links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const art=document.querySelector('.hero-art');if(window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){art.addEventListener('mousemove',e=>{const r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;const card=art.querySelector('.character-card');card.style.transform=`rotateY(${-9+x*10}deg) rotateX(${3-y*8}deg) translateY(${-y*7}px)`});art.addEventListener('mouseleave',()=>art.querySelector('.character-card').style.transform='')};


// Extra cinematic polish: scroll progress and subtle ambient particles.
(()=>{
 const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;const pct=max>0?(scrollY/max)*100:0;document.documentElement.style.setProperty('--scroll-progress',pct+'%')};
 addEventListener('scroll',updateProgress,{passive:true});updateProgress();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let i=0;i<16;i++){const dot=document.createElement('i');dot.className='ambient-particle';dot.style.setProperty('--left',(Math.random()*100)+'%');dot.style.setProperty('--duration',(10+Math.random()*13)+'s');dot.style.setProperty('--delay',(-Math.random()*20)+'s');dot.style.opacity='';document.body.appendChild(dot)}
 }
})();
// Secondary-page navigation helpers can be added here.
