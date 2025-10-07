import React from 'react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
  { id: 'github', label: 'Github', href: 'https://github.com/avanthika22', external: true },
]

export default function Navbar({ active, onToggleTheme }) {
  const handleClick = (e, link) => {
    if (link.external) {
      // open external links like GitHub in a new tab
      return
    }

    e.preventDefault()
    const el = document.getElementById(link.id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="nav">
      <div className="container nav-wrap">
        <div className="brand">
          Avanthika Kanna<span style={{ opacity: 0.5 }}></span>
        </div>

        <ul>
          {links.map(link => (
            <li key={link.id}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="external"
                >
                  {link.label}
                </a>
              ) : (
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleClick(e, link)}
                  className={active === link.id ? 'active' : ''}
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
        >
          🌓
        </button>
      </div>
    </nav>
  )
}
