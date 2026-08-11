document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const el=document.querySelector(a.getAttribute('href')); if(el){e.preventDefault(); el.scrollIntoView({behavior:'smooth'});}
}));
const nav=document.querySelector('.nav');
window.addEventListener('scroll',()=>{nav.style.background=window.scrollY>30?'rgba(8,17,31,.94)':'rgba(8,17,31,.82)'});
