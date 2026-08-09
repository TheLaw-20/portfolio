import React, { useState } from 'react'
import Navbar from './componenets/Navbar/navbar'
import Hero from './componenets/Hero/hero'
import About from './componenets/About/about'
import Projects from './componenets/Projects/projects'
import Contact from './componenets/Contact/contact'

const App = () => {
  const [activePage, setActivePage] = useState('Home')

  const renderPage = () => {
    switch (activePage) {
      case 'Home':     return <Hero setActivePage={setActivePage} />
      case 'About':    return <About />
      case 'Projects': return <Projects />
      case 'Contact':  return <Contact />
      default:         return <Hero setActivePage={setActivePage} />
    }
  }

  return (
    <>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main key={activePage} style={{ animation: 'fadeIn 0.4s ease both' }}>
        {renderPage()}
      </main>
    </>
  )
}

export default App