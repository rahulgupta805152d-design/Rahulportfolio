import { useEffect, useState } from 'react'
import { Download, Eye, GitBranch, Mail } from 'lucide-react'
import profileImage from '../assets/images/rahul-kumar.jpg'

const roles = [
  'Junior Web Developer',
  'Java Developer',
  'Frontend Developer',
  'Aspiring Software Developer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const delay = deleting ? 45 : text === current ? 1300 : 90
    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setRoleIndex((roleIndex + 1) % roles.length)
      } else {
        setText(
          deleting
            ? current.slice(0, Math.max(0, text.length - 1))
            : current.slice(0, text.length + 1),
        )
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, deleting, roleIndex])

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />
      <div className="section-container hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">Hello, I'm</p>
          <h1>Rahul Kumar</h1>
          <h2><span className="typed-text">{text}</span><span className="cursor">|</span></h2>
          <p className="hero-description">
            I build responsive web applications and develop backend solutions using
            Java, Java Servlets, JDBC and Oracle Database.
          </p>
          <div className="hero-buttons">
            <a className="button primary" href="/RahulKumar_CV.pdf" download="RahulKumar_CV.pdf">
              <Download size={18} /> Download Resume
            </a>
            <a className="button secondary" href="#projects">
              <Eye size={18} /> View Projects
            </a>
            <a className="button ghost" href="#contact">Contact Me</a>
          </div>
          <div className="social-links">
            <a href="https://github.com/rahulgupta805152d-design" target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitBranch size={20} />
            </a>
            <a href="mailto:rgupta43701@gmail.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
        <div className="hero-photo reveal">
          <div className="photo-ring">
            <img src={profileImage} alt="Rahul Kumar" />
          </div>
          <div className="availability"><span /> Open to opportunities</div>
        </div>
      </div>
    </section>
  )
}
