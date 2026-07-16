import { useState, useEffect } from 'react'
import { GithubIcon, LinkedinIcon, InstagramIcon, TwitterIcon, ExternalLinkIcon, DownloadIcon } from './Icons'
import { roles } from '../data/data'

const Hero = ({ scrollTo }) => {
  const [typedText, setTypedText] = useState('')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIdx]
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) {
          setTypedText(current.slice(0, charIdx + 1))
          setCharIdx((c) => c + 1)
        } else {
          setTimeout(() => setDeleting(true), 1800)
        }
      } else {
        if (charIdx > 0) {
          setTypedText(current.slice(0, charIdx - 1))
          setCharIdx((c) => c - 1)
        } else {
          setDeleting(false)
          setRoleIdx((i) => (i + 1) % roles.length)
        }
      }
    }, deleting ? 60 : 100)
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, roleIdx])

  // Mouse parallax
  useEffect(() => {
    const handler = (e) =>
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  const socials = [
    { icon: <GithubIcon size={22} />, href: 'https://github.com/tanu86169' },
    { icon: <LinkedinIcon size={22} />, href: 'https://www.linkedin.com/in/tanumishra86169' },
    { icon: <InstagramIcon size={22} />, href: 'https://www.instagram.com/akra.timishra/' },
    { icon: <TwitterIcon size={22} />, href: 'https://x.com/Tanumishra2005' },
  ]

  return (
    <section
      id="home"
      className="grid-bg"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: 64 }}
    >
      {/* Background orbs */}
      <div className="hero-orb" style={{ width: 500, height: 500, background: 'rgba(234,179,8,0.07)', top: '10%', left: '60%', transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -15}px)` }} />
      <div className="hero-orb" style={{ width: 300, height: 300, background: 'rgba(6,182,212,0.05)', bottom: '20%', left: '5%', transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 10}px)` }} />
      <div className="hero-orb" style={{ width: 200, height: 200, background: 'rgba(168,85,247,0.06)', top: '30%', left: '30%', transform: `translate(${mousePos.x * -10}px, ${mousePos.y * 8}px)` }} />

      {/* Corner decorations */}
      <div style={{ position: 'absolute', top: 80, left: 24, width: 60, height: 60, borderTop: '1px solid rgba(234,179,8,0.3)', borderLeft: '1px solid rgba(234,179,8,0.3)' }} />
      <div style={{ position: 'absolute', bottom: 40, right: 24, width: 60, height: 60, borderBottom: '1px solid rgba(234,179,8,0.3)', borderRight: '1px solid rgba(234,179,8,0.3)' }} />

      <div
        style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}
        className="grid-2"
      >
        {/* Text Content */}
        <div style={{ animation: 'slide-up 0.8s ease forwards' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ width: 30, height: 1, background: '#EAB308' }} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#EAB308', letterSpacing: 3, textTransform: 'uppercase' }}>
              Portfolio 2025
            </span>
          </div>

          <h1
            className="hero-title gradient-heading"
            style={{ fontSize: '3.8rem', fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}
          >
            Tanu<br />Mishra
          </h1>

          <div style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 20, minHeight: '2rem', fontFamily: "'Space Mono', monospace", color: '#ddd' }}>
            <span style={{ color: '#EAB308' }}>{'>'}</span>{' '}
            <span>{typedText}</span>
            <span className="cursor-blink" style={{ color: '#EAB308' }}>|</span>
          </div>

          <p style={{ color: '#888', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 480, marginBottom: 36 }}>
            Crafting modern, responsive and user-friendly digital experiences.
            Turning ideas into elegant interfaces that people love to use.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 40 }}>
            <button
              className="btn-primary"
              style={{ padding: '14px 28px', borderRadius: 10, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}
              onClick={() => scrollTo('projects')}
            >
              View Projects <ExternalLinkIcon size={14} />
            </button>
            <a
              href="/resume.pdf"
              download
              style={{ textDecoration: "none" }}
            >
              <button
                className="btn-outline"
                style={{
                  padding: '14px 28px',
                  borderRadius: 10,
                  fontSize: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <DownloadIcon size={16} />
                Download Resume
              </button>
            </a>
          </div>

          <div style={{ display: 'flex', gap: 20 }}>
            {socials.map((s, i) => (
              <a key={i} href={s.href} className="social-icon" style={{ textDecoration: 'none' }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            {[1, 2].map((i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  inset: -20 * i,
                  borderRadius: '50%',
                  border: '1px solid rgba(234,179,8,0.15)',
                  animation: `pulse-ring ${2 + i * 0.5}s ease-out infinite`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
            <div
              className="float-anim glow-yellow"
              style={{
                width: 280, height: 280, borderRadius: '50%',
                background: 'linear-gradient(135deg, #1a1000 0%, #111 50%, #0a0800 100%)',
                border: '2px solid rgba(234,179,8,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}
            >
              <img
                src="/tanu.png"
                alt="Tanu"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '50%',
                }}
              />
              <div style={{
                position: 'absolute', top: 0, left: '-100%', width: '60%', height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(234,179,8,0.06), transparent)',
                animation: 'shimmer 3s infinite',
              }} />
            </div>

            {/* Available badge */}
            <div style={{
              position: 'absolute', bottom: 10, right: -10,
              background: '#EAB308', borderRadius: 20, padding: '6px 12px',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#000', animation: 'blink 1.5s infinite' }} />
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: '#000', fontWeight: 700 }}>
                Available
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.5 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: '#EAB308' }}>scroll</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, #EAB308, transparent)' }} />
      </div>
    </section>
  )
}

export default Hero
