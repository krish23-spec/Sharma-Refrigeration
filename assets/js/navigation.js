/* Navigation — sticky navbar & mobile menu */
function initNavigation(){
  const nav=document.querySelector('.navbar');
  const burger=document.querySelector('.hamburger');
  const menu=document.querySelector('.mobile-menu');

  // Scroll transform
  const onScroll=()=>{
    if(window.scrollY>10)nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});

  // Hamburger toggle
  if(burger&&menu){
    const toggle=(open)=>{
      const willOpen=open!==undefined?open:!menu.classList.contains('open');
      menu.classList.toggle('open',willOpen);
      burger.classList.toggle('open',willOpen);
      document.body.style.overflow=willOpen?'hidden':'';
      burger.setAttribute('aria-expanded',willOpen);
    };
    burger.addEventListener('click',()=>toggle());
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));
    // Escape closes
    document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
  }

  // Smooth anchor scroll (for in-page hash links)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const id=a.getAttribute('href');
      if(id.length>1){
        const t=document.querySelector(id);
        if(t){
          e.preventDefault();
          const y=t.getBoundingClientRect().top+window.scrollY-80;
          window.scrollTo({top:y,behavior:'smooth'});
        }
      }
    });
  });
}
