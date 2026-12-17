
import { useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    )
  }

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>

      <div className="
        min-h-screen
        bg-[#F3F0E8]
        dark:bg-[#202824]
        text-[#242423]
        dark:text-[#F3F0E8]
        transition-colors
        duration-500
      ">

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>

        <Footer />

      </div>

    </div>
  )
}

export default App
