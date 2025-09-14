import react from 'react'
import Navbar from './section/Navbar'
import Hero from './section/Hero'
import About from './section/About';
import { useState } from 'react';
import Work from './section/Work';
import Contact from './section/Contact';


const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="container mx-auto max-w-7xl">
      <Navbar/>
      <Hero/>
      <About/>
      <Work/>
      <Contact/>
      <section className='min-h-screen'/>
    </div>
  )
}

export default App;