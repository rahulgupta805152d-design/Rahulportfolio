import { GitBranch, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div><b>Rahul Kumar</b><span>Junior Web Developer</span></div>
        <nav aria-label="Footer navigation">
          <a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a>
          <a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <div className="footer-social">
          <a href="https://github.com/rahulgupta805152d-design" target="_blank" rel="noreferrer" aria-label="GitHub"><GitBranch /></a>
          <a href="mailto:rgupta43701@gmail.com" aria-label="Email"><Mail /></a>
        </div>
      </div>
      <p className="copyright">Copyright © 2026 Rahul Kumar. All Rights Reserved.</p>
    </footer>
  )
}
