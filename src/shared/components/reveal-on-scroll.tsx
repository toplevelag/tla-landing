'use client'

import { useEffect } from 'react'

/**
 * Mounts an IntersectionObserver on every `.reveal` element in the document
 * and adds the `.visible` class when they enter the viewport.
 *
 * Drop this once per page (server component pages can use it freely).
 */
export function RevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return null
}
