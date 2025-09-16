document.getElementById('year').textContent=new Date().getFullYear();
function toast(msg,type='info'){Toastify({text:msg,gravity:'top',position:'center',duration:2500,style:{background:type==='success'?'#22c55e':type==='error'?'#ef4444':'#0ea5e9'}}).showToast()}
const f=document.getElementById('contactForm'); f.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(f), ok=[...data.values()].every(v=>String(v).trim().length>0);
  if(!ok) return toast('يرجى إكمال جميع الحقول','error');
  toast('تم إرسال رسالتك ✉️','success'); f.reset();
});