import './navbar.css'
import React from 'react'
import profile from '../../assets/profile.jpg'

function Navbar({ activePage, setActivePage }) {
  const links = ['Home', 'About', 'Projects', 'Contact']

  const handleEmailClick = () => {
    window.location.href = 'mailto:lawrence3maurice@gmail.com'
  }

  return (
    <nav className='navbar' role="navigation" aria-label="Main navigation">
      <div className='navbar__profile'>
        <img src={profile} alt='Lawrence Maurice' />
      </div>

      <ul className='navbar__links'>
        {links.map((link) => (
          <li key={link}>
            <button
              id={`nav-${link.toLowerCase()}`}
              className={`navbar__link-btn ${activePage === link ? 'active' : ''}`}
              onClick={() => setActivePage(link)}
              aria-current={activePage === link ? 'page' : undefined}
            >
              {link}
            </button>
          </li>
        ))}
      </ul>

      <div className='navbar__email'>
        <button
          id="nav-email"
          className='navbar__email-btn'
          onClick={handleEmailClick}
          aria-label="Send email to Lawrence"
        >
          lawrence3maurice@gmail.com
        </button>
      </div>
    </nav>
  )
}

export default Navbar