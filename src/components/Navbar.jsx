
import { useState } from 'react'

function Navbar({ theme, onToggleTheme }) {

  // State to control the mobile navigation menu
  const [menuOpen, setMenuOpen] = useState(false)

  // All navigation links
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Work', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    
<nav className="
  sticky
  top-0
  z-50
  w-full
  border-b
  border-[#E5E1D8]
  dark:border-[#3A3936]
  bg-[#F3F0E8]
  dark:bg-[#242423]
  shadow-md
">


      <div className="max-w-6xl mx-auto px-6 py-5">

        {/* Main Navbar Row */}
        <div className="flex items-center justify-between">

          {/* Logo / Name */}
          <a
            href="#home"
            className="
              text-xl font-bold tracking-tight
              text-[#242423] dark:text-[#F3F0E8]
            "
          >
            Rohit Patil.
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  text-sm
                  text-[#55534D] dark:text-[#C5C2B9]
                  hover:text-[#242423]
                  dark:hover:text-white
                  transition-colors duration-200
                "
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Theme Toggle and Mobile Menu Button */}
          <div className="flex items-center gap-4">

            {/* Theme Button */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle colour theme"
              className="
                text-xl
                text-[#242423] dark:text-[#F3F0E8]
                hover:opacity-60
                transition
              "
            >
              {theme === 'light' ? '☾' : '☀'}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="
                md:hidden
                text-2xl
                text-[#242423] dark:text-[#F3F0E8]
              "
            >
              {menuOpen ? '×' : '☰'}
            </button>

          </div>

        </div>

        {/* Mobile Navigation Links */}
        {menuOpen && (
          <div className="
            md:hidden
            flex flex-col gap-5
            pt-6 pb-2
          ">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="
                  text-sm
                  text-[#55534D] dark:text-[#C5C2B9]
                  hover:text-[#242423]
                  dark:hover:text-white
                "
              >
                {link.name}
              </a>
            ))}

          </div>
        )}

      </div>

    </nav>
  )
}

export default Navbar
