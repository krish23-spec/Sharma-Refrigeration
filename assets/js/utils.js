/* Utils — back-to-top, lazy loading fallback */
function initUtils(){
  const bt=document.querySelector('.back-top');
  if(bt){
    window.addEventListener('scroll',()=>{
      bt.classList.toggle('show',window.scrollY>600);
    },{passive:true});
    bt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  }

  // Lazy load fallback for images without native support
  if(!('loading' in HTMLImageElement.prototype)){
    document.querySelectorAll('img[loading="lazy"]').forEach(img=>{
      const src=img.dataset.src||img.src;
      img.src=src;
    });
  }
}
