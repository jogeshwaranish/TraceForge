'use client'

import { Shield, GitBranch, Zap, Clock, Users, Code2 } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Source-Grounded Truth',
    description: 'Every piece of documentation is traced back to actual commits and PRs. No hallucinations, just cryptographically verified facts.',
    gradient: 'from-matrix-green to-primary-600',
  },
  {
    icon: GitBranch,
    title: 'Deep Git Integration',
    description: 'Analyzes your entire Git history, including branches, commits, pull requests, and code reviews with forensic precision.',
    gradient: 'from-primary-600 to-emerald-500',
  },
  {
    icon: Zap,
    title: 'Real-Time Awareness',
    description: 'Understands uncommitted changes in your working directory for instant documentation updates. Always current.',
    gradient: 'from-emerald-500 to-green-400',
  },
  {
    icon: Clock,
    title: 'Auto-Sync Protocol',
    description: 'Automatically syncs with your repository to keep documentation current with every push. Set it and forget it.',
    gradient: 'from-green-400 to-lime-500',
  },
  {
    icon: Users,
    title: 'Team Intelligence',
    description: 'Track who made what changes and why. Perfect context for team onboarding and knowledge transfer.',
    gradient: 'from-lime-500 to-green-400',
  },
  {
    icon: Code2,
    title: 'Developer-First',
    description: 'Built by hackers, for hackers. Integrates seamlessly with your existing workflow and security practices.',
    gradient: 'from-matrix-green to-primary-500',
  },
]

export default function Features() {
  return (
    <section className="py-24 bg-black relative overflow-hidden" id="features">
      {/* Grid background */}
      <div className="absolute inset-0 matrix-grid opacity-10" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-matrix-green font-mono text-sm">[FEATURES]</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 font-mono text-gray-100">
            Why <span className="neon-text">TraceForge</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            The only documentation platform that guarantees <span className="text-matrix-green font-mono">trustworthiness</span> through source verification
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-matrix-gray rounded-lg p-8 border border-matrix-green/20 hover:border-matrix-green/60 transition-all duration-300 hover:shadow-lg hover:shadow-matrix-green/20 overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-matrix-green/30`}>
                <feature.icon className="w-7 h-7 text-black" />
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-bold mb-3 text-gray-100 font-mono">{feature.title}</h3>
              <p className="relative text-gray-400 leading-relaxed font-light">{feature.description}</p>
              
              {/* Hex decoration */}
              <div className="absolute bottom-4 right-4 text-matrix-green/10 font-mono text-xs group-hover:text-matrix-green/30 transition-colors">
                0x{(index + 1).toString(16).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
