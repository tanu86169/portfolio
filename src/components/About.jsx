import { skills } from '../data/data'

const stats = [
  { label: 'Projects',    val: '20+' },
  { label: 'Experience',  val: '2 Yrs' },
  { label: 'Certificates', val: '6+' },
]

const About = () => (
  <section id="about" style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
    <div style={{ textAlign: 'center', marginBottom: 60 }}>
      <span className="section-badge">Who I Am</span>
      <h2 className="gradient-heading" style={{ fontSize: '2.8rem', fontWeight: 800 }}>About Me</h2>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }} className="grid-2">
      {/* Bio Card */}
      <div className="glass" style={{ borderRadius: 20, padding: 36 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{
            width: 44, height: 44, background: 'rgba(234,179,8,0.15)', borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
          }}>
            👋
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>Hello, I'm Tanu</div>
            <div style={{ color: '#EAB308', fontSize: 13, fontFamily: "'Space Mono', monospace" }}>Mern Stack Developer</div>
          </div>
        </div>

        <p style={{ color: '#aaa', lineHeight: 1.8, marginBottom: 20 }}>
          I'm a passionate Mern Stack Developer with a love for building clean, performant, and accessible
          web applications. I specialize in React.js and modern CSS frameworks, with a growing expertise
          in full-stack development.
        </p>
        <p style={{ color: '#aaa', lineHeight: 1.8, marginBottom: 28 }}>
          When I'm not writing code, I'm exploring new design trends, contributing to open-source
          projects, or sharing my learnings through technical writing. I believe great software is
          built at the intersection of strong engineering and thoughtful design.
        </p>

        <div style={{ display: 'flex', gap: 12 }}>
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                flex: 1, background: 'rgba(234,179,8,0.06)', borderRadius: 12, padding: 16,
                textAlign: 'center', border: '1px solid rgba(234,179,8,0.12)',
              }}
            >
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#EAB308' }} className="text-glow-yellow">
                {s.val}
              </div>
              <div style={{ fontSize: 12, color: '#666', letterSpacing: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Bars */}
      <div>
        {skills.map((item, i) => (
          <div key={i} style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{item.skill}</span>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: item.color }}>
                {item.pct}%
              </span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 20, height: 6, overflow: 'hidden' }}>
              <div style={{
                width: `${item.pct}%`, height: '100%', borderRadius: 20,
                background: `linear-gradient(90deg, ${item.color}88, ${item.color})`,
                boxShadow: `0 0 10px ${item.color}66`,
                transition: 'width 1s ease',
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default About
