import { gsap } from 'gsap'

/**
 * Animation utility functions for common GSAP animations
 */

export const fadeIn = (element: HTMLElement | string, duration = 0.6) => {
  return gsap.to(element, {
    opacity: 1,
    duration,
    ease: 'power2.out'
  })
}

export const fadeOut = (element: HTMLElement | string, duration = 0.6) => {
  return gsap.to(element, {
    opacity: 0,
    duration,
    ease: 'power2.in'
  })
}

export const slideUp = (element: HTMLElement | string, duration = 0.8) => {
  return gsap.from(element, {
    y: 50,
    opacity: 0,
    duration,
    ease: 'power3.out'
  })
}

export const slideDown = (element: HTMLElement | string, duration = 0.8) => {
  return gsap.from(element, {
    y: -50,
    opacity: 0,
    duration,
    ease: 'power3.out'
  })
}

export const scaleIn = (element: HTMLElement | string, duration = 0.6) => {
  return gsap.from(element, {
    scale: 0.8,
    opacity: 0,
    duration,
    ease: 'back.out(1.7)'
  })
}

export const staggerFadeIn = (
  elements: HTMLElement[] | string,
  stagger = 0.1,
  duration = 0.6
) => {
  return gsap.to(elements, {
    opacity: 1,
    y: 0,
    duration,
    stagger,
    ease: 'power2.out'
  })
}

export const parallaxScroll = (
  element: HTMLElement | string,
  speed = 0.5
) => {
  return gsap.to(element, {
    y: () => window.scrollY * speed,
    ease: 'none'
  })
}

export const rotate3D = (
  element: HTMLElement,
  x: number,
  y: number,
  duration = 0.3
) => {
  return gsap.to(element, {
    rotateX: x,
    rotateY: y,
    duration,
    ease: 'power2.out',
    transformPerspective: 1000
  })
}

export const magneticHover = (
  element: HTMLElement,
  event: MouseEvent,
  strength = 0.3
): void => {
  const rect = element.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  
  const deltaX = (event.clientX - centerX) * strength
  const deltaY = (event.clientY - centerY) * strength

  gsap.to(element, {
    x: deltaX,
    y: deltaY,
    duration: 0.3,
    ease: 'power2.out'
  })
}

export const resetMagnetic = (element: HTMLElement): void => {
  gsap.to(element, {
    x: 0,
    y: 0,
    duration: 0.5,
    ease: 'elastic.out(1, 0.5)'
  })
}

export const textReveal = (
  element: HTMLElement | string,
  stagger = 0.03,
  duration = 0.8
) => {
  const chars = gsap.utils.toArray(`${element} span`)
  return gsap.to(chars, {
    y: 0,
    opacity: 1,
    duration,
    stagger,
    ease: 'power3.out'
  })
}

export const morphShape = (
  element: HTMLElement | string,
  path: string,
  duration = 1
) => {
  return gsap.to(element, {
    attr: { d: path },
    duration,
    ease: 'power2.inOut'
  })
}

export const pulseAnimation = (element: HTMLElement | string) => {
  return gsap.to(element, {
    scale: 1.05,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  })
}

export const glowEffect = (element: HTMLElement | string) => {
  return gsap.to(element, {
    boxShadow: '0 0 30px rgba(14, 165, 233, 0.6)',
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  })
}

