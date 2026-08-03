/* Reviews slider — auto-advance & controls */
function initSlider(){
  const track=document.querySelector('.reviews-track');
  if(!track)return;
  const prev=document.querySelector('.slider-btn.prev');
  const next=document.querySelector('.slider-btn.next');
  let idx=0;
  const cards=track.children.length;

  function perView(){
    if(window.innerWidth<640)return 1;
    if(window.innerWidth<1080)return 2;
    return 3;
  }
  function update(){
    const pv=perView();
    const max=Math.max(0,cards-pv);
    idx=Math.max(0,Math.min(idx,max));
    const cardW=track.children[0].getBoundingClientRect().width+24;
    track.style.transform=`translateX(${-idx*cardW}px)`;
  }
  if(prev)prev.addEventListener('click',()=>{idx--;update()});
  if(next)next.addEventListener('click',()=>{idx++;update()});
  window.addEventListener('resize',update);

  // Auto-advance
  let timer=setInterval(()=>{
    const pv=perView();
    const max=Math.max(0,cards-pv);
    idx=idx>=max?0:idx+1;
    update();
  },5500);
  track.parentElement.addEventListener('mouseenter',()=>clearInterval(timer));

  setTimeout(update,50);
}
