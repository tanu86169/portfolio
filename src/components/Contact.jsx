import { useState } from 'react'
import { GithubIcon, LinkedinIcon, InstagramIcon, TwitterIcon, SendIcon } from './Icons'

const contactInfo = [
  { icon: '📧', label: 'Email', value: 'tanu86169@gmail.com' },
  { icon: '📍', label: 'Location', value: 'Kanpur' },
  { icon: '💼', label: 'Status', value: 'Open to Opportunities' },
]

const socialIcons = [GithubIcon, LinkedinIcon, InstagramIcon, TwitterIcon]

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ name: '', email: '', message: '' })
  }

  const updateField = (field) => (e) =>
    setFormState((prev) => ({ ...prev, [field]: e.target.value }))

  const socialIcons = [
    {
      icon: GithubIcon,
      link: "https://github.com/tanu86169",
    },
    {
      icon: LinkedinIcon,
      link: "https://linkedin.com/in/tanumishra86169",
    },
    {
      icon: TwitterIcon,
      link: "https://x.com/Tanumishra2005",
    },
    {
      icon: InstagramIcon,
      link: "https://instagram.com/your_username",
    },
  ];

  return (
    <section id="contact" style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <span className="section-badge">Get In Touch</span>
        <h2 className="gradient-heading" style={{ fontSize: '2.8rem', fontWeight: 800 }}>Contact Me</h2>
        <p style={{ color: '#666', marginTop: 12, fontSize: '1rem' }}>
          Have a project in mind? Let's build something great together.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 48, alignItems: 'start' }} className="grid-2">
        {/* Info */}
        <div>
          <div className="glass" style={{ borderRadius: 20, padding: 32, marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: 20, color: '#EAB308' }}>
              Let's Connect
            </h3>
            {contactInfo.map((info, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 20 }}>{info.icon}</div>
                <div>
                  <div style={{ fontSize: 11, color: '#555', letterSpacing: 1, textTransform: 'uppercase', fontFamily: "'Space Mono', monospace" }}>
                    {info.label}
                  </div>
                  <div style={{ fontSize: 14, color: '#ddd', marginTop: 2 }}>{info.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            {socialIcons.map((item, i) => {
              const Icon = item.icon;

              return (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  style={{
                    width: 44,
                    height: 44,
                    background: '#111',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                  }}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Form */}
        <div className="glass" style={{ borderRadius: 20, padding: 36 }}>
          <form onSubmit={handleSubmit}>
            {[
              { label: 'Your Name', field: 'name', type: 'text', placeholder: 'Tanu Mishra' },
              { label: 'Email Address', field: 'email', type: 'email', placeholder: 'hello@example.com' },
            ].map(({ label, field, type, placeholder }) => (
              <div key={field} style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: 12, color: '#888', letterSpacing: 1, textTransform: 'uppercase', fontFamily: "'Space Mono', monospace", marginBottom: 8 }}>
                  {label}
                </label>
                <input
                  type={type}
                  className="input-field"
                  placeholder={placeholder}
                  value={formState[field]}
                  onChange={updateField(field)}
                  required
                />
              </div>
            ))}

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 12, color: '#888', letterSpacing: 1, textTransform: 'uppercase', fontFamily: "'Space Mono', monospace", marginBottom: 8 }}>
                Message
              </label>
              <textarea
                className="input-field"
                rows={5}
                placeholder="Tell me about your project..."
                value={formState.message}
                onChange={updateField('message')}
                required
                style={{ resize: 'vertical', minHeight: 130 }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{
              width: '100%', padding: '14px', borderRadius: 12, fontSize: 15,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              {submitted ? '✓ Message Sent!' : <><SendIcon /> Send Message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
