/* Animations — Intersection Observer reveal + counters + button ripple */
function initAnimations(){
  // Reveal on scroll
  const els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}
      });
    },{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    els.forEach(el=>io.observe(el));
  }else{els.forEach(el=>el.classList.add('in'))}

  // Count-up numbers
  const counters=document.querySelectorAll('[data-count]');
  const countIO=new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){animateCount(en.target);countIO.unobserve(en.target)}
    });
  },{threshold:.4});
  counters.forEach(c=>countIO.observe(c));

  function animateCount(el){
    const end=parseInt(el.getAttribute('data-count'),10);
    const dur=1600;const start=performance.now();
    const step=(now)=>{
      const p=Math.min((now-start)/dur,1);
      const eased=1-Math.pow(1-p,3);
      el.textContent=Math.floor(end*eased).toLocaleString();
      if(p<1)requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Button ripple
  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('click',function(e){
      const rect=this.getBoundingClientRect();
      const s=document.createElement('span');
      s.className='ripple';
      const d=Math.max(rect.width,rect.height);
      s.style.width=s.style.height=d+'px';
      s.style.left=(e.clientX-rect.left-d/2)+'px';
      s.style.top=(e.clientY-rect.top-d/2)+'px';
      this.appendChild(s);
      setTimeout(()=>s.remove(),600);
    });
  });
}
