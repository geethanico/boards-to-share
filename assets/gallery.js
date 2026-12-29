
(function(){
 const pics=[...document.querySelectorAll('img[data-gallery-src]')];
 const reveal=img=>{if(img.dataset.gallerySrc){img.src=img.dataset.gallerySrc;img.removeAttribute('data-gallery-src')}};
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){reveal(e.target);observer.unobserve(e.target)}}),{rootMargin:'180px'});
  pics.forEach(img=>observer.observe(img));
 }else pics.forEach(reveal);
 document.querySelectorAll('.event-gallery').forEach(section=>{
  const track=section.querySelector('.photo-track');if(!track)return;
  const prev=section.querySelector('[data-prev]'),next=section.querySelector('[data-next]');
  function update(){prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2}
  function move(dir){const slides=[...track.children];const positions=slides.map(s=>s.offsetLeft-slides[0].offsetLeft);const x=track.scrollLeft;const n=dir>0?positions.find(p=>p>x+4):positions.slice().reverse().find(p=>p<x-4);track.scrollTo({left:n===undefined?(dir>0?track.scrollWidth:0):n,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  track.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);if('ResizeObserver' in window)new ResizeObserver(update).observe(track);
  update();
 });
})();
