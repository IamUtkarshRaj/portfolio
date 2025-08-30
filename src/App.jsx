import React from 'react'
import Navbar from './section/Navbar.jsx';
import Hero from './section/Hero.jsx';
import About from './section/About.jsx';
import Skills from './section/Skills.jsx';
import Work from './section/Work.jsx';
import Contact from './section/Contact.jsx';
import StarsCanvas from './components/Stars.jsx';

const App = () => {
  return (
    <div>
      <main className="max-w-7xl mx-auto relative">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Work />
      </main>
        <div className='relative z-0'>
          <Contact />
          <StarsCanvas />
        </div>
    </div>
  )
}

export default App;
