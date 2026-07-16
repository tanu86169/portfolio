import { certificates } from '../data/data'
import { CertIcon } from './Icons'

const Certificates = () => (
  <section id="certificates" style={{ padding: '100px 24px', background: '#070707', position: 'relative' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 50%, rgba(234,179,8,0.02) 0%, transparent 60%)' }} />

    <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <span className="section-badge">Achievements</span>
        <h2 className="gradient-heading" style={{ fontSize: '2.8rem', fontWeight: 800 }}>Certificates</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {certificates.map((cert, i) => (
          <div key={i} className="cert-card" style={{ padding: 24, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{
              width: 52, height: 52, background: 'rgba(234,179,8,0.1)', borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#EAB308', flexShrink: 0, border: '1px solid rgba(234,179,8,0.2)',
            }}>
              <CertIcon />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{cert.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#888', fontSize: 12 }}>{cert.issuer}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: '#EAB308' }}>{cert.year}</span>
              </div>
              <span style={{
                display: 'inline-block', marginTop: 8,
                background: 'rgba(234,179,8,0.08)', color: '#EAB308', fontSize: 10,
                padding: '2px 10px', borderRadius: 20, letterSpacing: 1, textTransform: 'uppercase',
                fontFamily: "'Space Mono', monospace",
              }}>
                {cert.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Certificates
