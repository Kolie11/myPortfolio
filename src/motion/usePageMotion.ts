import type { RefObject } from 'react'
import { EASE_OUT, MOTION_OK, ScrollTrigger, gsap, useGSAP } from './gsap'

/*
  Toutes les animations de la page, au même endroit.
  Elles s'accrochent à des attributs data-* posés dans les composants :
  - data-hero-photo / data-hero-img / data-hero-line / data-hero-rule / data-hero-fade : arrivée du haut de page
  - data-count="10" : chiffre qui compte jusqu'à sa valeur
  - data-reveal : bloc qui monte en fondu quand il entre à l'écran
  - data-rule : petit trait bleu qui se dessine
  - data-clip + data-parallax : capture qui se dévoile quand elle arrive à l'écran
  - data-word : mots du grand titre de contact
  - data-progress : barre bleue de progression en haut
*/
const introHero = () => {
  const tl = gsap.timeline({ defaults: { ease: EASE_OUT, duration: 1.2 } })

  tl.from('[data-hero-photo]', { clipPath: 'inset(100% 0% 0% 0% round 2rem)', duration: 1.4, ease: 'expo.inOut' })
    .from('[data-hero-img]', { scale: 1.3, duration: 1.8 }, '<0.15')
    .from('[data-hero-line]', { yPercent: 110, stagger: 0.1 }, 0.3)
    .from('[data-hero-rule]', { scaleX: 0, transformOrigin: 'left center', duration: 0.9 }, 0.75)
    .from('[data-hero-fade]', { y: 24, autoAlpha: 0, stagger: 0.07, duration: 0.9 }, 0.8)

  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const counter = { value: 0 }
    const end = Number(el.dataset.count)
    el.textContent = '0'
    tl.to(counter, { value: end, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(counter.value))) }, 1)
  })

  // Le portrait descend un peu moins vite que la page
  gsap.to('[data-hero-photo]', {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true },
  })
}

const revealOnScroll = () => {
  gsap.set('[data-reveal]', { autoAlpha: 0, y: 40 })
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: EASE_OUT, stagger: 0.08, overwrite: true }),
  })

  gsap.utils.toArray<HTMLElement>('[data-rule]').forEach((rule) => {
    gsap.from(rule, { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease: EASE_OUT, scrollTrigger: { trigger: rule, start: 'top 92%', once: true } })
  })

  gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((frame) => {
    gsap.from(frame, {
      clipPath: 'inset(18% 10% 18% 10% round 1.5rem)',
      duration: 1.4,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: frame, start: 'top 85%', once: true },
    })
    // La capture elle-même se resserre pendant le dévoilement (sans rogner l'image à la fin)
    const image = frame.querySelector('[data-parallax]')
    if (image) gsap.from(image, { scale: 1.12, duration: 1.6, ease: EASE_OUT, scrollTrigger: { trigger: frame, start: 'top 85%', once: true } })
  })

  const words = gsap.utils.toArray<HTMLElement>('[data-word]')
  if (words.length) {
    gsap.from(words, { yPercent: 110, duration: 1.1, ease: EASE_OUT, stagger: 0.08, scrollTrigger: { trigger: words[0], start: 'top 88%', once: true } })
  }

  gsap.to('[data-progress]', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
}

export const usePageMotion = (scope: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        introHero()
        revealOnScroll()
      })

      // Les polices changent la hauteur des textes : on recalcule les positions une fois chargées
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
    },
    { scope },
  )
}
