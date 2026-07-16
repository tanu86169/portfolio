import { useState, useEffect } from 'react'
import { MenuIcon, CloseIcon } from './Icons'
import { navLinks } from '../data/data'

const Navbar = ({ scrollTo }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { threshold: 0.4 }
    )
    navLinks.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleScroll = (id) => {
    scrollTo(id)
    setMenuOpen(false)
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      borderBottom: '1px solid rgba(234,179,8,0.08)',
      backdropFilter: 'blur(20px)',
      background: 'rgba(0,0,0,0.85)',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 24px',
        height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <div style={{
          fontFamily: "'Space Mono', monospace", fontSize: 18,
          fontWeight: 700, color: '#EAB308', letterSpacing: 1,
        }} className="text-glow-yellow">
          <img src="favicon.svg" alt="favicon" style={{marginTop:"10px"}}/>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: 32 }} className="hide-mobile">
          {navLinks.map((link) => (
            <button
              key={link}
              className={`nav-link ${activeSection === link ? 'active' : ''}`}
              onClick={() => handleScroll(link)}
            >
              {link}
            </button>
          ))}
        </div>

        <button
          className="btn-primary hide-mobile"
          style={{ padding: '8px 20px', borderRadius: 8, fontSize: 13 }}
          onClick={() => handleScroll('contact')}
        >
          Hire Me
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', color: '#EAB308', cursor: 'pointer' }}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div style={{
          background: '#0a0a0a',
          borderTop: '1px solid rgba(234,179,8,0.1)',
          padding: '20px 24px',
        }}>
          {navLinks.map((link) => (
            <div
              key={link}
              onClick={() => handleScroll(link)}
              style={{
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                cursor: 'pointer',
                fontSize: 13,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: activeSection === link ? '#EAB308' : '#999',
              }}
            >
              {link}
            </div>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
