 // ===== Utilities =====
    function toast(msg, type='info'){
      Toastify({
        text: msg, duration: 2500, gravity: 'top', position: 'center',
        style:{background: type==='success' ? '#22c55e' : type==='error' ? '#ef4444' : '#0ea5e9'}
      }).showToast();
    }
    function getUsers(){ try { return JSON.parse(localStorage.getItem('news_users') || '[]'); } catch { return []; } }
    function saveUsers(list){ localStorage.setItem('news_users', JSON.stringify(list)); }
    function getSession(){ try { return JSON.parse(localStorage.getItem('news_session') || 'null'); } catch { return null; } }
    function clearSession(){ localStorage.removeItem('news_session'); }

    // ===== شريط تنبيه لو المستخدم مسجّل دخول =====
    (function showSessionBanner(){
      const s = getSession();
      const box = document.getElementById('sessionAlert');
      if(!s || !s.email || !box) return;
      box.classList.add('show');
      box.innerHTML = `
        أنت مسجّل الدخول كـ <strong>${s.name || s.email}</strong>.
        <a href="./index.html" style="color:#93c5fd;text-decoration:underline;margin-inline:.4rem">الانتقال للرئيسية</a>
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

    // ===== إظهار/إخفاء كلمات المرور =====
    document.querySelectorAll('.toggle-pass').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.getAttribute('data-target');
        const input = document.getElementById(id);
        if(!input) return;
        const show = input.getAttribute('type') === 'password';
        input.setAttribute('type', show ? 'text' : 'password');
        btn.innerHTML = show ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    });

    // ===== معالجة التسجيل =====
    const form = document.getElementById('registerForm');
    form.addEventListener('submit', (e)=>{
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim().toLowerCase();
      const pass  = form.password.value;
      const conf  = form.confirm.value;

      // تحقق أولي
      if(name.length < 3){ toast('الاسم لا يقل عن 3 أحرف', 'error'); return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toast('صيغة الإيميل غير صحيحة', 'error'); return; }
      if(pass.length < 6){ toast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'error'); return; }
      if(pass !== conf){ toast('كلمتا المرور غير متطابقتان', 'error'); return; }

      const users = getUsers();
      if(users.find(u => u.email === email)){ toast('هذا البريد مسجّل مسبقًا', 'error'); return; }

      // حفظ المستخدم (تعليمي فقط — لا تحفظ كلمات المرور نصيًا في الإنتاج)
      users.push({ name, email, password: pass, createdAt: Date.now() });
      saveUsers(users);

      toast('تم إنشاء الحساب 🎉 سيتم تحويلك لتسجيل الدخول', 'success');
      setTimeout(()=> { window.location.href = './login.html'; }, 700);
    });