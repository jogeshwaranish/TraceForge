'use client'

import { Github, Twitter, Linkedin, Mail, Terminal, Shield, Lock } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-gray-400 py-16 border-t border-matrix-green/20 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 matrix-grid opacity-5" />
      
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-black border-2 border-matrix-green rounded-lg flex items-center justify-center">
                <Terminal className="w-6 h-6 text-matrix-green" />
              </div>
              <h3 className="text-2xl font-bold text-gray-100 font-mono">
                Trace<span className="text-matrix-green">Forge</span>
              </h3>
            </div>
            <p className="text-gray-500 mb-6 max-w-md font-light">
              Source-grounded AI documentation that traces back to your Git history. 
              <span className="text-matrix-green font-mono"> No hallucinations</span>, just cryptographically verified facts.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-matrix-gray rounded-lg flex items-center justify-center border border-matrix-green/20 hover:border-matrix-green hover:bg-matrix-green/10 transition-all"
              >
                <Github className="w-5 h-5 text-matrix-green" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-matrix-gray rounded-lg flex items-center justify-center border border-matrix-green/20 hover:border-matrix-green hover:bg-matrix-green/10 transition-all"
              >
                <Twitter className="w-5 h-5 text-matrix-green" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-matrix-gray rounded-lg flex items-center justify-center border border-matrix-green/20 hover:border-matrix-green hover:bg-matrix-green/10 transition-all"
              >
                <Linkedin className="w-5 h-5 text-matrix-green" />
              </a>
              <a
                href="mailto:hello@traceforge.dev"
                className="w-10 h-10 bg-matrix-gray rounded-lg flex items-center justify-center border border-matrix-green/20 hover:border-matrix-green hover:bg-matrix-green/10 transition-all"
              >
                <Mail className="w-5 h-5 text-matrix-green" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-4 font-mono flex items-center gap-2">
              <span className="text-matrix-green">$</span> Product
            </h4>
            <ul className="space-y-3 font-mono text-sm">
              <li>
                <a href="#features" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> Protocol
                </a>
              </li>
              <li>
                <a href="#demo" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> Terminal
                </a>
              </li>
              <li>
                <a href="#waitlist" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gray-100 font-semibold mb-4 font-mono flex items-center gap-2">
              <span className="text-matrix-green">$</span> Company
            </h4>
            <ul className="space-y-3 font-mono text-sm">
              <li>
                <a href="#about" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> About
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> Blog
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> Careers
                </a>
              </li>
              <li>
                <a href="mailto:hello@traceforge.dev" className="hover:text-matrix-green transition-colors flex items-center gap-2">
                  <span className="text-matrix-green/50">{'>'}</span> Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-matrix-green/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-mono flex items-center gap-2">
            <Shield className="w-4 h-4 text-matrix-green" />
            © {currentYear} TraceForge. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-mono">
            <a href="#privacy" className="hover:text-matrix-green transition-colors">
              Privacy
            </a>
            <a href="#terms" className="hover:text-matrix-green transition-colors">
              Terms
            </a>
            <a href="#security" className="hover:text-matrix-green transition-colors flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Security
            </a>
          </div>
        </div>

        {/* Status indicator */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-gray-600">
            <div className="w-2 h-2 rounded-full bg-matrix-green animate-pulse" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
