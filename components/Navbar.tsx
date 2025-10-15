'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Terminal, Lock } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#how-it-works', label: 'Protocol' },
    { href: '#features', label: 'Features' },
    { href: '#demo', label: 'Terminal' },
    { href: '#waitlist', label: 'Access' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-lg border-b border-matrix-green/30'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-black border-2 border-matrix-green rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-matrix-green/50 transition-all">
              <Terminal className="w-6 h-6 text-matrix-green" />
            </div>
            <span className="text-xl font-bold text-gray-100 font-mono">
              Trace<span className="text-matrix-green">Forge</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-400 hover:text-matrix-green font-medium transition-colors font-mono text-sm relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-matrix-green transition-all group-hover:w-full" />
              </a>
            ))}
            <a
              href="#waitlist"
              className="px-6 py-2.5 bg-matrix-green text-black rounded-lg font-bold hover:bg-primary-400 transition-all hover:scale-105 shadow-lg shadow-matrix-green/30 font-mono"
            >
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                GET ACCESS
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-matrix-green transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-matrix-green/20 animate-fade-in bg-black/95">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-400 hover:text-matrix-green font-medium transition-colors py-2 font-mono"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-matrix-green">{'>'}</span>
                    {link.label}
                  </span>
                </a>
              ))}
              <a
                href="#waitlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-2.5 bg-matrix-green text-black rounded-lg font-bold hover:bg-primary-400 transition-all text-center shadow-lg shadow-matrix-green/30 font-mono"
              >
                GET ACCESS
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
