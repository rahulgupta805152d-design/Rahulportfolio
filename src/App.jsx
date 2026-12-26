import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ArrowUp } from 'lucide-react'
import './styles/global.css'
import './styles/responsive.css'

function App() {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem('theme') || 'dark',
  )
  const [activeSection, setActiveSection] = useState('home')
  const [showTop, setShowTop] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 850)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))

    const handleScroll = () => setShowTop(window.scrollY > 550)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            revealObserver.unobserve(entry.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item))
    return () => revealObserver.disconnect()
  }, [loading])

  return (
    <>
      {loading && (
        <div className="loader" role="status" aria-label="Loading portfolio">
          <div className="loader-mark">RK</div>
          <span>Loading portfolio...</span>
        </div>
      )}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        activeSection={activeSection}
      />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certifications />
        <SoftSkills />
        <Contact />
      </main>
      <Footer />
      <button
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={20} />
      </button>
    </>
  )
}

export default App
