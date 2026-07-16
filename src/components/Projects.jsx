import { projects } from '../data/data'
import { ExternalLinkIcon, GithubIcon } from './Icons'

const Projects = () => (
  <section id="projects" style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
    <div style={{ textAlign: 'center', marginBottom: 60 }}>
      <span className="section-badge">What I've Built</span>
      <h2 className="gradient-heading" style={{ fontSize: '2.8rem', fontWeight: 800 }}>Projects</h2>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }} className="grid-3">
      {projects.map((p, i) => (
        <div key={i} className="project-card">
          {/* Visual */}
         <div
  style={{
    background: "#111",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  }}
>
  {/* IMAGE SECTION */}
  <div
    style={{
      position: "relative",
      height: 180,
      width: "100%",
    }}
  >
    <img
      src={p.image}
      alt={p.title}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
      }}
    />

    {/* smooth fade bottom */}
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        height: "60%",
        background:
          "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #111 100%)",
      }}
    />
  </div>
</div>
          {/* Content */}
          <div style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 10, color: '#fff' }}>{p.title}</h3>
            <p style={{ color: '#777', fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{p.description}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
              {p.tech.map((t, j) => (
                <span key={j} style={{
                  background: 'rgba(234,179,8,0.08)',
                  border: '1px solid rgba(234,179,8,0.15)',
                  color: '#EAB308', fontSize: 11, padding: '3px 10px', borderRadius: 20,
                  fontFamily: "'Space Mono', monospace",
                }}>
                  {t}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>

              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: 1, textDecoration: "none" }}
              >
                <button
                  className="btn-primary"
                  style={{
                    width: "100%",
                    padding: '9px 16px',
                    borderRadius: 8,
                    fontSize: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <ExternalLinkIcon size={13} /> Live Demo
                </button>
              </a>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: 1, textDecoration: "none" }}
              >
                <button
                  className="btn-outline"
                  style={{
                    width: "100%",
                    padding: '9px 16px',
                    borderRadius: 8,
                    fontSize: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <GithubIcon size={13} /> GitHub
                </button>
              </a>

            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default Projects
