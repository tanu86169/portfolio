const Footer = () => (
  <footer style={{ borderTop: '1px solid rgba(234,179,8,0.08)', padding: '32px 24px', textAlign: 'center' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 16, color: '#EAB308', fontWeight: 700 }}><img src="favicon.svg" alt="favicon" style={{marginTop:"10px"}}/>
</span>
    </div>
    <p style={{ color: '#444', fontSize: 13, fontFamily: "'Space Mono', monospace" }}>
      Designed &amp; Built by <span style={{ color: '#EAB308' }}>Tanu Mishra</span> · {new Date().getFullYear()}
    </p>
    <p style={{ color: '#333', fontSize: 11, marginTop: 8, letterSpacing: 2, textTransform: 'uppercase' }}>
      Full Stack Developer · React Specialist
    </p>
  </footer>
)

export default Footer
