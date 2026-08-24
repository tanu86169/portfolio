import { projects } from '../data/data'
import { ExternalLinkIcon, GithubIcon } from './Icons'

const Projects = () => (
  <section id="projects" className="projects-section">
    <div className="projects-heading">
      <div>
        <span className="section-badge">Selected Work / 04</span>
        <h2 className="gradient-heading">Projects</h2>
      </div>
      <p>Interfaces built with care, from first click to final detail.</p>
    </div>

    <div className="projects-list">
      {projects.map((p, i) => (
        <article key={i} className={`project-row${p.featured ? ' project-row-featured' : ''}`}>

          {/* Left: index + title */}
          <div className="project-row-left">
            <span className="project-row-num">0{i + 1}</span>
            <div className="project-row-info">
              <div className="project-row-title-line">
                <h3>{p.title}</h3>
                {p.featured && <span className="project-row-badge">Featured</span>}
              </div>
              <p className="project-row-desc">{p.description}</p>
            </div>
          </div>

          {/* Center: tech tags */}
          <div className="project-row-tech">
            {p.tech.map((t, j) => <span key={j}>{t}</span>)}
          </div>

          {/* Right: links */}
          <div className="project-row-links">
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-row-link-btn"
              aria-label={`Open ${p.title} live demo`}
            >
              <ExternalLinkIcon size={15} />
              <span>Live</span>
            </a>
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-row-gh-btn"
              aria-label={`Open ${p.title} GitHub`}
            >
              <GithubIcon size={15} />
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Projects
