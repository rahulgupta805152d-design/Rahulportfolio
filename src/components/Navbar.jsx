import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

const links = ['home', 'about', 'skills', 'education', 'projects', 'certifications', 'contact']

export default function Navbar({ theme, setTheme, activeSection }) {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="nav-container">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Rahul Kumar home">
          <span>RK</span>
          <b>Rahul Kumar</b>
        </a>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={activeSection === item ? 'active' : ''}
              onClick={closeMenu}
            >
              {item === 'certifications' ? 'Certificates' : item}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
