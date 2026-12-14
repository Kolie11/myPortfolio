import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Les plugins sont enregistrés une seule fois, ici.
gsap.registerPlugin(useGSAP, ScrollTrigger)

// Les animations ne tournent que si la personne n'a pas demandé « moins d'animations ».
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const EASE_OUT = 'expo.out'

export { gsap, ScrollTrigger, useGSAP }
