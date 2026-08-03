/* Main JS — orchestrates modules, DOM ready */
document.addEventListener('DOMContentLoaded',()=>{
  if(window.initNavigation)initNavigation();
  if(window.initAnimations)initAnimations();
  if(window.initGallery)initGallery();
  if(window.initSlider)initSlider();
  if(window.initFAQ)initFAQ();
  if(window.initContactForm)initContactForm();
  if(window.initUtils)initUtils();

  // Set active nav based on current page
  const path=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a=>{
    const href=a.getAttribute('href');
    if(href===path||(path===''&&href==='index.html'))a.classList.add('active');
  });

  // Update current year in footer
  document.querySelectorAll('.year-now').forEach(el=>el.textContent=new Date().getFullYear());
});
