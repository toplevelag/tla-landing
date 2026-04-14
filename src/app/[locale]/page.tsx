'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import { Link } from '@/i18n/navigation'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import {
  PROCESS_META,
  PROJECTS_META,
  SERVICES_META,
  STACK,
  WHY_US_META,
} from '@/shared/constants/site'

export default function Home() {
  const t = useTranslations('home')
  const tServices = useTranslations('services.items')
  const tProjects = useTranslations('projects.items')
  const tProcess = useTranslations('process.steps')
  const tWhy = useTranslations('whyUs.items')

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const typewriterRef = useRef<HTMLSpanElement>(null)

  // Typewriter words pulled from translations as a plain array via raw
  const typewriterWords = t.raw('typewriter') as string[]

  useEffect(() => {
    const canvas = canvasRef.current
    const heroEl = heroRef.current
    if (!canvas || !heroEl) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = 0
    let H = 0
    type Particle = {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      alpha: number
      pulse: number
      _a: number
    }
    let particles: Particle[] = []
    const mouse = { x: -9999, y: -9999, active: false }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = heroEl.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = true
    }
    const handleMouseLeave = () => {
      mouse.active = false
      mouse.x = -9999
      mouse.y = -9999
    }
    heroEl.addEventListener('mousemove', handleMouseMove)
    heroEl.addEventListener('mouseleave', handleMouseLeave)

    const resize = () => {
      W = canvas.width = heroEl.offsetWidth
      H = canvas.height = heroEl.offsetHeight
    }

    const initParticles = () => {
      particles = []
      const n = Math.floor((W * H) / 5000)
      for (let i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          r: Math.random() * 2 + 0.6,
          alpha: Math.random() * 0.55 + 0.35,
          pulse: Math.random() * Math.PI * 2,
          _a: 0,
        })
      }
    }

    const handleResize = () => {
      resize()
      initParticles()
    }
    resize()
    initParticles()
    window.addEventListener('resize', handleResize)

    let rafId = 0
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (const p of particles) {
        p.pulse += 0.018
        const pulseAlpha = p.alpha + Math.sin(p.pulse) * 0.15
        if (mouse.active) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const d = Math.sqrt(dx * dx + dy * dy)
          const radius = 160
          if (d < radius) {
            const force = (1 - d / radius) * 0.04
            p.vx += dx * force * 0.1
            p.vy += dy * force * 0.1
          }
        }
        p.vx *= 0.97
        p.vy *= 0.97
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed < 0.15) {
          p.vx += (Math.random() - 0.5) * 0.1
          p.vy += (Math.random() - 0.5) * 0.1
        }
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) {
          p.x = 0
          p.vx = Math.abs(p.vx)
        }
        if (p.x > W) {
          p.x = W
          p.vx = -Math.abs(p.vx)
        }
        if (p.y < 0) {
          p.y = 0
          p.vy = Math.abs(p.vy)
        }
        if (p.y > H) {
          p.y = H
          p.vy = -Math.abs(p.vy)
        }
        p._a = Math.max(0.2, Math.min(0.9, pulseAlpha))
      }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 150
          if (d < maxDist) {
            const opacity = 0.35 * (1 - d / maxDist)
            ctx.beginPath()
            ctx.strokeStyle = `rgba(155,94,255,${opacity})`
            ctx.lineWidth = 0.8
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      if (mouse.active) {
        for (const p of particles) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const d = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 180
          if (d < maxDist) {
            const opacity = 0.6 * (1 - d / maxDist)
            ctx.beginPath()
            ctx.strokeStyle = `rgba(192,132,252,${opacity})`
            ctx.lineWidth = 1
            ctx.moveTo(mouse.x, mouse.y)
            ctx.lineTo(p.x, p.y)
            ctx.stroke()
          }
        }
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(192,132,252,0.9)'
        ctx.fill()
      }
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(155,94,255,${p._a})`
        ctx.fill()
      }
      rafId = requestAnimationFrame(draw)
    }
    draw()

    // ── TYPEWRITER ──
    const tw = typewriterRef.current
    let wi = 0
    let ci = 0
    let deleting = false
    let twTimeout: ReturnType<typeof setTimeout> | null = null
    const type = () => {
      if (!tw) return
      const word = typewriterWords[wi]
      if (!deleting) {
        tw.textContent = word.slice(0, ci + 1)
        ci++
        if (ci === word.length) {
          deleting = true
          twTimeout = setTimeout(type, 2000)
          return
        }
        twTimeout = setTimeout(type, 65)
      } else {
        tw.textContent = word.slice(0, ci - 1)
        ci--
        if (ci === 0) {
          deleting = false
          wi = (wi + 1) % typewriterWords.length
          twTimeout = setTimeout(type, 300)
          return
        }
        twTimeout = setTimeout(type, 35)
      }
    }
    type()

    // ── REVEAL ON SCROLL ──
    const revealEls = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    revealEls.forEach((el) => observer.observe(el))

    return () => {
      cancelAnimationFrame(rafId)
      heroEl.removeEventListener('mousemove', handleMouseMove)
      heroEl.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
      if (twTimeout) clearTimeout(twTimeout)
      observer.disconnect()
    }
  }, [typewriterWords])

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section id="hero" ref={heroRef}>
        <canvas id="canvas-bg" ref={canvasRef}></canvas>
        <div className="hero-badge">{t('heroBadge')}</div>
        <h1 className="hero-title">
          {t('heroTitleLine1')}
          <br />
          {t('heroTitleWith')}{' '}
          <span className="typewriter-container" ref={typewriterRef}></span>
        </h1>
        <p className="hero-sub">{t('heroSub')}</p>
        <div className="hero-btns">
          <Link href="/contact" className="btn-primary">
            {t('heroCtaPrimary')}
          </Link>
          <Link href="/projects" className="btn-secondary">
            {t('heroCtaSecondary')}
          </Link>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          <span>{t('heroScroll')}</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div id="marquee">
        <div className="marquee-track">
          {[...STACK, ...STACK].map((s, i) => (
            <div className="marquee-item" key={i}>
              <span className="marquee-dot"></span>
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section id="services">
        <div className="section-center">
          <div className="section-tag reveal">{t('servicesTag')}</div>
          <h2 className="section-title reveal reveal-delay-1">
            {t('servicesTitlePre')}{' '}
            <span>{t('servicesTitleHighlight')}</span>{' '}
            {t('servicesTitlePost')}
          </h2>
          <p className="section-sub reveal reveal-delay-2">
            {t('servicesSubtitle')}
          </p>
        </div>
        <div className="services-grid">
          {SERVICES_META.map((s, i) => (
            <div
              className={`service-card reveal reveal-delay-${(i % 4) + 1}`}
              key={s.id}
            >
              <div className="service-icon">{s.icon}</div>
              <h3>{tServices(`${s.id}.title`)}</h3>
              <p>{tServices(`${s.id}.short`)}</p>
              <Link href={`/services#${s.id}`} className="service-link">
                {t('servicesLearnMore')}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process">
        <div style={{ maxWidth: '700px' }}>
          <div className="section-tag reveal">{t('processTag')}</div>
          <h2 className="section-title reveal reveal-delay-1">
            {t('processTitlePre')}{' '}
            <span>{t('processTitleHighlight')}</span> {t('processTitlePost')}
          </h2>
          <p className="section-sub reveal reveal-delay-2">
            {t('processSubtitle')}
          </p>
        </div>
        <div className="process-grid">
          {PROCESS_META.map((step, i) => (
            <div
              className={`process-step reveal reveal-delay-${i + 1}`}
              key={step.num}
            >
              <span className="step-num">{step.num}</span>
              <h3>{tProcess(`${step.num}.title`)}</h3>
              <p>{tProcess(`${step.num}.short`)}</p>
              {i < PROCESS_META.length - 1 && (
                <div className="process-arrow">→</div>
              )}
            </div>
          ))}
        </div>
        <div style={{ marginTop: '50px', textAlign: 'center' }}>
          <Link href="/process" className="btn-secondary">
            {t('processFull')}
          </Link>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div style={{ maxWidth: '700px' }}>
          <div className="section-tag reveal">{t('projectsTag')}</div>
          <h2 className="section-title reveal reveal-delay-1">
            {t('projectsTitlePre')}{' '}
            <span>{t('projectsTitleHighlight')}</span>
            {t('projectsTitlePost')}
          </h2>
          <p className="section-sub reveal reveal-delay-2">
            {t('projectsSubtitle')}
          </p>
        </div>
        <div className="projects-grid">
          {PROJECTS_META.map((p, i) => {
            const tags = tProjects.raw(`${p.slug}.tags`) as string[]
            const kpis = tProjects.raw(`${p.slug}.kpis`) as {
              num: string
              label: string
            }[]
            return (
              <Link
                href={`/projects#${p.slug}`}
                className={`project-card reveal reveal-delay-${i + 1}`}
                key={p.slug}
              >
                <div className="project-thumb">
                  <span className="proj-emoji">{p.emoji}</span>
                </div>
                <div className="project-body">
                  <div className="project-tags">
                    {tags.map((tag) => (
                      <span className="ptag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3>{tProjects(`${p.slug}.name`)}</h3>
                  <p>{tProjects(`${p.slug}.description`)}</p>
                  <div className="project-kpi">
                    {kpis.map((k, ki) => (
                      <div key={ki}>
                        <span className="kpi-num">{k.num}</span>
                        <span className="kpi-label">{k.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* WHY */}
      <section id="why">
        <div
          className="section-center"
          style={{ maxWidth: '600px', margin: '0 auto' }}
        >
          <div className="section-tag reveal">{t('whyTag')}</div>
          <h2 className="section-title reveal reveal-delay-1">
            {t('whyTitlePre')} <span>{t('whyTitleHighlight')}</span>{' '}
            {t('whyTitlePost')}
          </h2>
          <p className="section-sub reveal reveal-delay-2">
            {t('whySubtitle')}
          </p>
        </div>
        <div className="why-grid" style={{ marginTop: '60px' }}>
          {WHY_US_META.map((w, i) => (
            <div
              className={`why-item reveal reveal-delay-${(i % 4) + 1}`}
              key={w.id}
            >
              <div className="why-icon">{w.icon}</div>
              <div>
                <h4>{tWhy(`${w.id}.title`)}</h4>
                <p>{tWhy(`${w.id}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta">
        <div className="cta-box">
          <div
            className="section-tag reveal"
            style={{ justifyContent: 'center' }}
          >
            {t('ctaTag')}
          </div>
          <h2 className="reveal reveal-delay-1">
            {t('ctaTitlePre')
              .split('\n')
              .map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}{' '}
            <span style={{ color: 'var(--purple-neon)' }}>
              {t('ctaTitleHighlight')}
            </span>
            {t('ctaTitlePost')}
          </h2>
          <p className="reveal reveal-delay-2">{t('ctaSubtitle')}</p>
          <div className="cta-buttons reveal reveal-delay-3">
            <Link href="/contact#agenda" className="btn-primary">
              {t('ctaPrimary')}
            </Link>
            <Link href="/contact" className="btn-secondary">
              {t('ctaSecondary')}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
