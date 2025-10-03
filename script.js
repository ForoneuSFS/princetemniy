// Бургер-меню
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => nav.classList.toggle('active'));

// Плавный скролл
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    nav.classList.remove('active');
  });
});

// Анимация появления секций
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add('show'); });
},{threshold:0.2});
document.querySelectorAll('section').forEach(sec=>io.observe(sec));
// Ставим на паузу видео при переходе по навигации
const videoEl = document.querySelector('.video-player');
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => {
    if (videoEl && !videoEl.paused) videoEl.pause();
  });
});
// Кровавые "подтеки": включаем, когда видео играет
const wrap = document.querySelector('.video-wrap.blood');
const vid  = document.querySelector('.video-player');

if (wrap && vid) {
  // создаём 4 "капли"
  for (let i = 0; i < 10; i++){
    const d = document.createElement('span');
    d.className = 'drip';
    wrap.appendChild(d);
  }

  const setDrips = (on) => {
    if (on) wrap.classList.add('dripping');
    else    wrap.classList.remove('dripping');
  };

  vid.addEventListener('play',  ()=> setDrips(true));
  vid.addEventListener('pause', ()=> setDrips(false));
  vid.addEventListener('ended', ()=> setDrips(false));
}
