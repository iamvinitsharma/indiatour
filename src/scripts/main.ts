import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
(window as any).__gsap = { gsap, ScrollTrigger, reduce };

/* ---------- Smooth scrolling (disabled for reduced motion and touch) ---------- */
let lenis: Lenis | null = null;
if (!reduce && finePointer) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis;
}

/* ---------- Header: always visible; turns solid once the page leaves the hero ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => { header?.classList.toggle('is-solid', window.scrollY > 40); };
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobile(); });

/* ---------- Mobile nav ---------- */
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const mobile = document.querySelector<HTMLElement>('[data-mobile-nav]');
function closeMobile() {
  if (!mobile || mobile.hidden) return;
  mobile.hidden = true; menuBtn?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('nav-open'); lenis?.start(); document.body.style.overflow = '';
}
menuBtn?.addEventListener('click', () => {
  if (!mobile) return;
  if (mobile.hidden) {
    mobile.hidden = false; menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open'); lenis?.stop(); document.body.style.overflow = 'hidden';
    mobile.querySelector<HTMLElement>('a')?.focus();
  } else closeMobile();
});

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
}), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
document.querySelectorAll('[data-reveal], [data-mask]').forEach((el, i) => {
  const d = (el as HTMLElement).dataset.delay;
  if (d) (el as HTMLElement).style.transitionDelay = `${d}ms`;
  io.observe(el);
});

/* ---------- Parallax photographs ---------- */
if (!reduce) {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || '12');
    const img = el.querySelector('img');
    if (!img) return;
    gsap.set(img, { scale: 1 + amt / 100, transformOrigin: 'center' });
    gsap.fromTo(img, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* Split-line headline reveals: elements with [data-split] */
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const words = el.textContent!.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent!.trim());
    el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true"><span>${w}</span></span>`).join(' ');
    gsap.set(el.querySelectorAll('.w'), { display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.08em' });
    gsap.from(el.querySelectorAll('.w > span'), {
      yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
}

/* ---------- Magnetic buttons (fine pointers only) ---------- */
if (finePointer && !reduce) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25); yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------- Newsletter (simulated) ---------- */
document.querySelectorAll<HTMLFormElement>('[data-newsletter]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input')!;
    const msg = form.querySelector('.news-msg')!;
    if (!input.checkValidity()) { msg.textContent = 'Enter a valid email address, for example name@example.com.'; input.focus(); return; }
    msg.textContent = 'Subscribed. (Prototype — no data was sent.)';
    form.reset();
  });
});

/* ---------- Accordions ([data-accordion] uses <details>) animate height ---------- */
document.querySelectorAll<HTMLDetailsElement>('details[data-anim]').forEach((d) => {
  const summary = d.querySelector('summary')!;
  const body = d.querySelector<HTMLElement>('.acc-body')!;
  summary.addEventListener('click', (e) => {
    if (reduce) return;
    e.preventDefault();
    if (d.open) {
      gsap.to(body, { height: 0, duration: 0.45, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(body, { height: 'auto' }); ScrollTrigger.refresh(); } });
    } else {
      d.open = true;
      gsap.from(body, { height: 0, duration: 0.55, ease: 'power3.out', onComplete: () => ScrollTrigger.refresh() });
    }
  });
});

window.addEventListener('load', () => ScrollTrigger.refresh());
