(() => {
  const hdr = document.getElementById('hdr');
  const heroImg = document.getElementById('heroImg');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('stuck', y > 40);
    if (heroImg && !reduced) heroImg.style.transform = `translate3d(0,${Math.min(y * 0.14, 90)}px,0) scale(1.02)`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  let count = 0;
  const bagCount = document.getElementById('bagCount');
  const toast = document.getElementById('toast');
  let t;
  const say = (msg) => {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(t); t = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  document.querySelectorAll('.add').forEach((btn) => {
    btn.addEventListener('click', () => {
      count += 1; bagCount.textContent = count;
      say(`أُضيف «${btn.dataset.name}» إلى الحقيبة`);
      btn.classList.add('done');
      setTimeout(() => btn.classList.remove('done'), 1600);
    });
  });
  document.getElementById('bagBtn').addEventListener('click', () => {
    say(count ? `${count} في الحقيبة — الدفع عند الزيارة أو بالتوصيل` : 'الحقيبة فارغة حتى الآن');
  });

  const form = document.getElementById('newsForm');
  const note = document.getElementById('newsNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = document.getElementById('email').value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (!ok) { note.style.color = '#E0A5A5'; note.textContent = 'تحقّق من صيغة البريد الإلكتروني.'; return; }
    note.style.color = ''; note.textContent = 'تم التسجيل. أول رسالة تصلك في بداية الشهر.';
    form.reset();
  });
  const mm = document.getElementById('mobileMenu');
  const openM = () => { mm.classList.add('open'); mm.setAttribute('aria-hidden','false'); };
  const closeM = () => { mm.classList.remove('open'); mm.setAttribute('aria-hidden','true'); };
  document.getElementById('menuBtn').addEventListener('click', openM);
  document.getElementById('menuClose').addEventListener('click', closeM);
  mm.querySelectorAll('a').forEach(a => a.addEventListener('click', closeM));
})();
