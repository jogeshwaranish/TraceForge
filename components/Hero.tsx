'use client'

import { ArrowRight, GitBranch, Terminal, Shield } from 'lucide-react'

export default function Hero() {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Matrix grid background */}
      <div className="absolute inset-0 matrix-grid opacity-30" />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-primary-900/20 via-black to-black" />
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-matrix-gray rounded-full border border-matrix-green/30 mb-8 hover:border-matrix-green/60 transition-colors">
            <Terminal className="w-4 h-4 text-matrix-green animate-pulse" />
            <span className="text-sm font-mono text-matrix-green">
              {'>'} source --grounded --traceable
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 font-mono">
            <span className="text-gray-100">Forge Documentation</span>
            <br />
            <span className="neon-text">From Git History</span>
          </h1>

          {/* Glitch line effect */}
          <div className="h-px w-64 mx-auto mb-8 bg-gradient-to-r from-transparent via-matrix-green to-transparent animate-pulse" />

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            <span className="text-matrix-green font-mono">TraceForge</span> automatically generates 
            <span className="text-primary-400"> source-grounded documentation</span> by analyzing 
            commits, PRs, and local changes. <span className="text-matrix-green">No hallucinations.</span> Just facts.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToWaitlist}
              className="group px-8 py-4 bg-matrix-green text-black rounded-lg font-bold shadow-lg hover:shadow-matrix-green/50 transition-all duration-200 hover:scale-105 flex items-center gap-2 font-mono animate-glow"
            >
              <Shield className="w-5 h-5" />
              Join the Waitlist
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-transparent text-matrix-green rounded-lg font-bold border-2 border-matrix-green/50 hover:border-matrix-green hover:bg-matrix-green/10 transition-all duration-200 font-mono">
              <span className="flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                View Demo
              </span>
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-16 flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 text-sm text-gray-500 font-mono">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i} 
                    className="w-8 h-8 rounded-full border-2 border-matrix-green bg-gradient-to-br from-primary-900 to-black flex items-center justify-center"
                  >
                    <GitBranch className="w-4 h-4 text-matrix-green" />
                  </div>
                ))}
              </div>
              <span className="text-gray-400">
                <span className="text-matrix-green font-bold">500+</span> developers securing their docs
              </span>
            </div>
          </div>

          {/* Terminal cursor effect */}
          <div className="mt-12 inline-flex items-center gap-2 text-matrix-green font-mono text-sm">
            <span className="opacity-60">$</span>
            <span>trace --init</span>
            <span className="animate-flicker">_</span>
          </div>
        </div>
      </div>
    </section>
  )
}
