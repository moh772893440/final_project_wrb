 // ===== Utilities =====
    function toast(msg, type='info'){
      Toastify({
        text: msg, duration: 2500, gravity: 'top', position: 'center',
        style:{background: type==='success' ? '#22c55e' : type==='error' ? '#ef4444' : '#0ea5e9'}
      }).showToast();
    }
    function getUsers(){ try { return JSON.parse(localStorage.getItem('news_users') || '[]'); } catch { return []; } }
    function setSession(user){ localStorage.setItem('news_session', JSON.stringify({ email:user.email, name:user.name || user.email, ts: Date.now() })); }
    function getSession(){ try { return JSON.parse(localStorage.getItem('news_session') || 'null'); } catch { return null; } }
    function clearSession(){ localStorage.removeItem('news_session'); }

    (function(){
      const btn = document.querySelector('.toggle-pass');
      const pwd = document.getElementById('password');
      btn?.addEventListener('click', ()=>{
        if(!pwd) return;
        const show = pwd.getAttribute('type') === 'password';
        pwd.setAttribute('type', show ? 'text' : 'password');
        btn.innerHTML = show ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    })();

    (function showSessionBanner(){
      const s = getSession();
      const box = document.getElementById('sessionAlert');
      if(!s || !s.email || !box) return;
      box.classList.add('show');
      box.innerHTML = `
        أنت مسجّل الدخول بالفعل كـ <strong>${s.name || s.email}</strong>.
        <a href="./index.html" style="color:#86efac;text-decoration:underline;margin-inline:.4rem">الانتقال للرئيسية</a>
        |
        <a href="#" id="logoutLink" style="color:#fca5a5;text-decoration:underline;margin-inline:.4rem">تسجيل الخروج</a>
      `;
      document.getElementById('logoutLink')?.addEventListener('click', (e)=>{
        e.preventDefault();
        clearSession();
        toast('تم تسجيل الخروج', 'success');
        location.reload();
      });
    })();

    // ===== معالجة تسجيل الدخول =====
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = form.email.value.trim().toLowerCase();
      const pass  = form.password.value;

      // تحقق أولي
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toast('صيغة الإيميل غير صحيحة', 'error'); return; }
      if(pass.length < 6){ toast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error'); return; }

      const users = getUsers();
      const user  = users.find(u => u.email === email);
      if(!user){ toast('هذا البريد غير مسجّل — أنشئ حسابًا أولًا', 'error'); return; }
      if(user.password !== pass){ toast('كلمة المرور غير صحيحة', 'error'); return; }

      setSession(user);
      toast('مرحبًا بك 👋', 'success');
      setTimeout(()=> { window.location.href = './index.html'; }, 600);
    });