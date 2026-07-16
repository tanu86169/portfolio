import { techStack } from '../data/data'

const TechStack = () => (
  <section id="tech" style={{ padding: '100px 24px', background: '#070707', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(234,179,8,0.03) 0%, transparent 70%)' }} />

    <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <span className="section-badge">Tools & Technologies</span>
        <h2 className="gradient-heading" style={{ fontSize: '2.8rem', fontWeight: 800 }}>Tech Stack</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16 }}>
        {techStack.map((tech, i) => (
          <div
            key={i}
            className="tech-card"
            style={{ '--card-color': tech.color, borderRadius: 16, padding: '24px 16px', textAlign: 'center', cursor: 'default' }}
          >
            <div style={{ fontSize: 36, marginBottom: 10 }}>{tech.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 13, color: tech.color, textShadow: `0 0 10px ${tech.color}66` }}>
              {tech.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default TechStack
