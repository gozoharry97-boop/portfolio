/**
 * Animations du site.
 * - Au chargement (titres, photo, bandeau) : en CSS pur, dans global.css.
 * - Au scroll (apparitions, barre de lecture, timeline) : GSAP + ScrollTrigger.
 * - Si l'utilisateur a activé « réduire les animations », rien ne bouge.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T & HTMLElement>(sel));

/* ---------- Mot qui défile sous le titre (toutes les 2,2 s) ---------- */
function rotator() {
  const el = document.querySelector<HTMLElement>('[data-rotator]');
  if (!el || reduit) return;
  const mots: string[] = JSON.parse(el.dataset.rotator ?? '[]');
  let i = 0;
  setInterval(() => {
    i = (i + 1) % mots.length;
    gsap
      .timeline()
      .to(el, { yPercent: -60, opacity: 0, duration: 0.25, ease: 'power2.in' })
      .call(() => {
        el.textContent = mots[i];
      })
      .fromTo(el, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
  }, 2200);
}

/* ---------- Filtres de la page Projets ---------- */
function filtres() {
  const group = document.querySelector('[data-filters]');
  if (!group) return;
  const boutons = $$<HTMLButtonElement>('[data-filter]', group);
  const cartes = $$('[data-grid] [data-cats]');
  const enBref = document.querySelector<HTMLElement>('[data-short]');
  const status = document.querySelector<HTMLElement>('[data-filter-status]');

  boutons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter!;
      boutons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const visibles = cartes.filter((c) => f === 'tous' || c.dataset.cats!.split(' ').includes(f));
      cartes.forEach((c) => (c.hidden = !visibles.includes(c)));
      if (enBref) enBref.hidden = !(f === 'tous' || f === 'b2b');
      if (status) status.textContent = `${visibles.length} projet${visibles.length > 1 ? 's' : ''} affiché${visibles.length > 1 ? 's' : ''}`;
      if (!reduit) {
        gsap.fromTo(
          visibles,
          { opacity: 0, y: 24, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'expo.out', stagger: 0.08, clearProps: 'transform' },
        );
      }
      ScrollTrigger.refresh();
    }),
  );
}

/* ---------- Animations au scroll ---------- */
function scroll() {
  if (reduit) return;
  gsap.registerPlugin(ScrollTrigger);

  // Apparition des sections
  const reveals = $$('[data-reveal]');
  gsap.set(reveals, { y: 48 });
  ScrollTrigger.batch(reveals, {
    start: 'top 88%',
    once: true,
    onEnter: (els) => {
      els.forEach((el) => el.classList.add('is-in'));
      gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 });
    },
  });

  // Barre de progression de lecture (études de cas)
  const prog = document.querySelector('[data-progress]');
  if (prog) {
    gsap.to(prog, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.2 },
    });
  }

  // Images entre les sections : léger dézoom pendant le scroll
  $$('[data-parallax] img').forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.08 },
      { scale: 1, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'center center', scrub: true } },
    );
  });

  // Rail de la section Parcours qui se remplit pendant la lecture
  const rail = document.querySelector('[data-rail]');
  const fill = document.querySelector('[data-rail-fill]');
  if (rail && fill) {
    gsap.fromTo(
      fill,
      { scaleY: 0 },
      { scaleY: 1, ease: 'none', scrollTrigger: { trigger: rail, start: 'top 70%', end: 'bottom 60%', scrub: 0.3 } },
    )
  }

  // Recalcul une fois les images chargées
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

rotator();
filtres();
scroll();

/* ---------- Repères sur les images de projets ----------
   Indépendant de GSAP : la classe is-in lance l'animation CSS quand l'image est visible
   (si « réduire les animations » est actif, le CSS affiche les repères directement). */
const reperes = document.querySelectorAll<HTMLElement>('[data-reperes]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.35 },
  );
  reperes.forEach((el) => io.observe(el));
} else {
  reperes.forEach((el) => el.classList.add('is-in'));
}
