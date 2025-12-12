
import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const loc = useLocation()
  const isActive = path => loc.pathname === path
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [theme, setTheme] = React.useState(() => localStorage.getItem('theme') || 'light')

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <header className="header" role="banner">
      <div className="container navbar">
        <Link to="/" className="brand">Business<span className="dot">.</span></Link>

        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <span className="sr-only">Toggle menu</span>
          ☰
        </button>

        <nav id="primary-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`} role="navigation">
          <ul>
            <li><Link className={isActive('/') ? 'active' : ''} to="/">Home</Link></li>
            <li><Link className={isActive('/services') ? 'active' : ''} to="/services">Services</Link></li>
            <li><Link className={isActive('/portfolio') ? 'active' : ''} to="/portfolio">Portfolio</Link></li>
            <li><Link className={isActive('/about') ? 'active' : ''} to="/about">About</Link></li>
            <li><Link className={isActive('/contact') ? 'active' : ''} to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button className="theme-toggle" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} aria-pressed={theme === 'dark'}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  )
}
