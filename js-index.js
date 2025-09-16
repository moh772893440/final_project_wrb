document.querySelectorAll('#year').forEach(s=>s.textContent=new Date().getFullYear());
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#mainNav');
toggle&&nav&&toggle.addEventListener('click',()=>nav.classList.toggle('open'));
(function bindModals(){
  document.querySelectorAll('[data-open]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href'); if(href&&href.startsWith('#')){e.preventDefault(); const m=document.querySelector(href); m&&m.setAttribute('aria-hidden','false');}
    });
  });
  document.querySelectorAll('[data-close], .modal').forEach(el=>{
    el.addEventListener('click',e=>{
      if(e.target.classList.contains('modal')||el.hasAttribute('data-close')){(el.closest('.modal')||el).setAttribute('aria-hidden','true');}
    });
  });
})();
function toast(msg,type='info'){window.Toastify?Toastify({text:msg,gravity:'top',position:'center',duration:2500,style:{background:type==='success'?'#22c55e':type==='error'?'#ef4444':'#0ea5e9'}}).showToast():alert(msg)}
(function slider(){
  const s=document.getElementById('heroSlider'); if(!s) return;
  const slides=[...s.querySelectorAll('.slide')],prev=s.querySelector('.prev'),next=s.querySelector('.next');
  let i=0; const show=n=>slides.forEach((el,k)=>el.classList.toggle('active',k===n));
  const go=d=>{i=(i+d+slides.length)%slides.length; show(i)}; prev?.addEventListener('click',()=>go(-1)); next?.addEventListener('click',()=>go(1));
  setInterval(()=>go(1),5000);
})();