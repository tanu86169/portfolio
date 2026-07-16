import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import About        from './components/About'
import TechStack    from './components/TechStack'
import Projects     from './components/Projects'
import Certificates from './components/Certificates'
import Contact      from './components/Contact'
import Footer       from './components/Footer'

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const App = () => (
  <div style={{ fontFamily: "'Syne', 'Space Grotesk', sans-serif", background: '#000', color: '#fff', overflowX: 'hidden' }}>
    <Navbar scrollTo={scrollTo} />
    <Hero   scrollTo={scrollTo} />
    <About />
    <TechStack />
    <Projects />
    <Certificates />
    <Contact />
    <Footer />
  </div>
)

export default App
