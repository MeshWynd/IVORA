/* ============================================================
   WEDDINGS BY IVORA — Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------- Lucide icons ---------------- */
  if (window.lucide) window.lucide.createIcons();

  /* ---------------- Footer year ---------------- */
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------------- Loader ---------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1600);
  });

  /* ---------------- AOS ---------------- */
  AOS.init({
    duration: 1100,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80
  });

  /* ---------------- Lenis smooth scroll ---------------- */
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  // Smooth anchor links via Lenis
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1 && document.querySelector(id)) {
        e.preventDefault();
        lenis.scrollTo(document.querySelector(id), { offset: -60, duration: 1.6 });
        // close mobile menu if open
        document.getElementById('mobileMenu')?.classList.remove('open');
        document.getElementById('menuToggle')?.classList.remove('open');
      }
    });
  });

  /* ---------------- Nav state ---------------- */
  const nav = document.querySelector('.luxury-nav');
  const philosophy = document.getElementById('philosophy');
  const booking = document.getElementById('booking');

  lenis.on('scroll', ({ scroll }) => {
    if (!nav) return;
    nav.classList.toggle('scrolled', scroll > 80);

    // Dark sections — invert nav
    const darkSections = [philosophy, booking].filter(Boolean);
    let onDark = false;
    darkSections.forEach(sec => {
      const r = sec.getBoundingClientRect();
      if (r.top < 80 && r.bottom > 80) onDark = true;
    });
    nav.classList.toggle('dark-mode', onDark);
  });

  /* ---------------- Mobile menu ---------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle?.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  /* ---------------- Custom cursor ---------------- */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (window.matchMedia('(pointer:fine)').matches && dot && ring) {
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    const animate = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    };
    animate();

    document.querySelectorAll('a, button, .story-card, .hslide, .btn-luxe, .btn-ghost, .testi-card, input, textarea')
      .forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
      });
  }

  /* ---------------- GSAP — hero reveals ---------------- */
  gsap.registerPlugin(ScrollTrigger);

  const heroTl = gsap.timeline({ delay: 2.0, defaults: { ease: 'expo.out' } });
  heroTl
    .to('.hero-eyebrow[data-reveal]', { opacity: 1, y: 0, duration: 1.2 }, 0)
    .to('.hero-title .line', { opacity: 1, y: 0, duration: 1.4, stagger: 0.12 }, 0.15)
    .to('.hero-lede[data-reveal]', { opacity: 1, y: 0, duration: 1.2 }, 0.6)
    .to('.hero-ctas[data-reveal]', { opacity: 1, y: 0, duration: 1.0 }, 0.8);

  // initial state via JS to avoid FOUC
  gsap.set('[data-reveal]', { opacity: 0, y: 40 });

  /* ---------------- Hero parallax ---------------- */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  /* ---------------- 3D tilt on story cards ---------------- */
  document.querySelectorAll('.story-card.tilt, .hslide').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateZ(0)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
    });
  });

  /* ---------------- Horizontal portfolio drag ---------------- */
  const hscroll = document.getElementById('hscroll');
  if (hscroll) {
    let isDown = false, startX = 0, scrollStart = 0;
    hscroll.addEventListener('mousedown', e => {
      isDown = true; startX = e.pageX - hscroll.offsetLeft; scrollStart = hscroll.scrollLeft;
    });
    ['mouseleave', 'mouseup'].forEach(ev => hscroll.addEventListener(ev, () => isDown = false));
    hscroll.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - hscroll.offsetLeft;
      hscroll.scrollLeft = scrollStart - (x - startX) * 1.6;
    });

    // Convert vertical wheel → horizontal when hovering
    hscroll.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        hscroll.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
  }

  /* ---------------- Magnetic buttons ---------------- */
  document.querySelectorAll('.btn-luxe, .btn-ghost').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  /* ---------------- Form ---------------- */
  const form = document.getElementById('inquireForm');
  const success = document.getElementById('formSuccess');
  form?.addEventListener('submit', () => {
    success?.classList.add('show');
    form.querySelectorAll('input, textarea').forEach(i => i.value = '');
    setTimeout(() => success?.classList.remove('show'), 6000);
  });

  /* ---------------- Refresh ScrollTrigger after Lenis ---------------- */
  ScrollTrigger.refresh();
});
