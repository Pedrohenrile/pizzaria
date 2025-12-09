// HERO CARROSSEL (simples)
(function(){
  const slides = Array.from(document.querySelectorAll('.hero .slide'));
  const dotsWrap = document.getElementById('carouselDots');
  const carousel = document.getElementById('heroCarousel');
  let idx = 0;
  const delay = 5000;
  let timer;
  if(!slides.length) return;

  slides.forEach((_,i)=>{
    const btn = document.createElement('button');
    btn.setAttribute('role','tab');
    btn.setAttribute('aria-selected', i===0 ? 'true' : 'false');
    btn.setAttribute('aria-label', `Slide ${i+1}`);
    btn.addEventListener('click', ()=> goTo(i));
    dotsWrap.appendChild(btn);
  });

  const dots = Array.from(dotsWrap.querySelectorAll('button'));
  function setActive(n){
    slides.forEach((s,i)=>s.classList.toggle('active', i===n));
    dots.forEach((d,i)=>d.setAttribute('aria-selected', i===n ? 'true' : 'false'));
    idx = n;
  }
  function next(){ setActive((idx+1)%slides.length); }
  function goTo(i){ clearTimeout(timer); setActive(i); start(); }
  function start(){ timer = setTimeout(()=>{ next(); start(); }, delay); }
  setActive(0); start();
  carousel.addEventListener('mouseenter', ()=> clearTimeout(timer));
  carousel.addEventListener('mouseleave', ()=> start());
  // swipe
  let touchX=null;
  carousel.addEventListener('touchstart', e=> touchX=e.changedTouches[0].screenX, {passive:true});
  carousel.addEventListener('touchend', e=>{
    if(touchX==null) return; const delta = e.changedTouches[0].screenX - touchX;
    if(Math.abs(delta)>40){ if(delta<0) next(); else setActive((idx-1+slides.length)%slides.length); }
    touchX=null;
  });
})();

// Mobile menu
const btn = document.getElementById('mobileMenu');
btn.addEventListener('click', ()=>{
  const nav = document.querySelector('nav');
  btn.classList.toggle('active');
  if(nav.style.display === 'flex'){ nav.style.display='none'; }
  else { nav.style.display='flex'; nav.style.flexDirection='column'; nav.style.position='absolute'; nav.style.right='20px'; nav.style.top='64px'; nav.style.background='rgba(0,0,0,0.6)'; nav.style.padding='12px'; nav.style.borderRadius='10px'; }
});

// Pequenas utilidades
function scrollToSection(sel){ document.querySelector(sel).scrollIntoView({behavior:'smooth'}); }
function openWhatsApp(item=''){
  const phone = '5511999999999'; // substitua pelo número real (formato: país+ddd+numero sem sinais)
  const text = encodeURIComponent(item ? `Olá! Gostaria de pedir: ${item}` : 'Olá! Gostaria de fazer um pedido.');
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}



 const slider = document.querySelector(".combos-slider");

  let scrollAmount = 0;

  setInterval(() => {
    if (window.innerWidth <= 768) {
      scrollAmount += 300;
      if (scrollAmount >= slider.scrollWidth) scrollAmount = 0;
      slider.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  }, 4000);
  
  
  
  
  // Slider Automático de Avaliações
let reviewIndex = 0;
const reviews = document.querySelectorAll(".review");

function showReviews() {
  reviews.forEach(r => r.classList.remove("active"));
  reviewIndex = (reviewIndex + 1) % reviews.length;
  reviews[reviewIndex].classList.add("active");
}

setInterval(showReviews, 3500);
