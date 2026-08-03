/* Contact form validation */
function initContactForm(){
  const form=document.querySelector('.contact-form');
  if(!form)return;

  const showErr=(g,msg)=>{g.classList.add('error');g.querySelector('.form-error').textContent=msg};
  const clearErr=(g)=>g.classList.remove('error');

  form.addEventListener('submit',function(e){
    e.preventDefault();
    let ok=true;
    const groups=form.querySelectorAll('.form-group');
    groups.forEach(g=>{
      const field=g.querySelector('input,textarea,select');
      if(!field)return;
      clearErr(g);
      const v=field.value.trim();
      if(field.hasAttribute('required')&&!v){showErr(g,'This field is required');ok=false;return}
      if(field.type==='email'&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){showErr(g,'Enter a valid email');ok=false;return}
      if(field.type==='tel'&&v&&!/^[0-9+\-\s()]{7,}$/.test(v)){showErr(g,'Enter a valid phone');ok=false}
    });
    if(!ok)return;

    const btn=form.querySelector('button[type=submit]');
    const orig=btn.innerHTML;
    btn.disabled=true;
    btn.innerHTML='<span class="spinner"></span> Sending...';
    setTimeout(()=>{
      btn.disabled=false;
      btn.innerHTML=orig;
      form.reset();
      showToast('Message sent!','We will call you back shortly.');
    },1400);
  });

  // Newsletter
  const nl=document.querySelector('.newsletter');
  if(nl){
    nl.addEventListener('submit',e=>{
      e.preventDefault();
      const inp=nl.querySelector('input');
      if(!inp.value.includes('@')){inp.focus();return}
      inp.value='';
      showToast('Subscribed!','Thanks for joining our newsletter.');
    });
  }
}

function showToast(title,text){
  let t=document.querySelector('.toast');
  if(!t){
    t=document.createElement('div');
    t.className='toast';
    t.innerHTML='<div class="t-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5L20 7"/></svg></div><div><strong></strong><small></small></div>';
    document.body.appendChild(t);
  }
  t.querySelector('strong').textContent=title;
  t.querySelector('small').textContent=text;
  t.classList.add('show');
  clearTimeout(t._to);
  t._to=setTimeout(()=>t.classList.remove('show'),3800);
}
