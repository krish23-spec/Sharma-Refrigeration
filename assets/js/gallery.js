/* Gallery — filtering + lightbox */
function initGallery(){
  const items=document.querySelectorAll('.masonry-item');
  const filters=document.querySelectorAll('.filter-btn');
  const box=document.querySelector('.lightbox');
  const boxImg=box?box.querySelector('img'):null;
  const boxClose=box?box.querySelector('.lightbox-close'):null;

  // Filters
  filters.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const f=btn.getAttribute('data-filter');
      filters.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      items.forEach(it=>{
        const cat=it.getAttribute('data-cat')||'';
        it.style.display=(f==='all'||cat.includes(f))?'':'none';
      });
    });
  });

  // Lightbox
  items.forEach(it=>{
    it.addEventListener('click',()=>{
      const img=it.querySelector('img');
      if(img&&box&&boxImg){boxImg.src=img.src;boxImg.alt=img.alt;box.classList.add('open')}
    });
  });
  if(boxClose)boxClose.addEventListener('click',()=>box.classList.remove('open'));
  if(box)box.addEventListener('click',e=>{if(e.target===box)box.classList.remove('open')});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box)box.classList.remove('open')});
}
